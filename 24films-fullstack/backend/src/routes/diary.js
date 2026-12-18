const express = require('express');
const prisma = require('../db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticateToken, async (req, res) => {
  try {
    const logs = await prisma.diaryLog.findMany({
      where: { userId: req.user.id },
      orderBy: [{ watchedDate: 'desc' }, { createdAt: 'desc' }],
    });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch diary' });
  }
});

router.get('/feed', async (req, res) => {
  try {
    const logs = await prisma.diaryLog.findMany({
      include: { user: { select: { id: true, username: true } } },
      orderBy: { createdAt: 'desc' },
      take: 30,
    });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch activity feed' });
  }
});

router.post('/', authenticateToken, async (req, res) => {
  try {
    const {
      tmdbId,
      movieTitle,
      posterPath,
      releaseYear,
      watchedDate,
      rating,
      reviewText,
      isRewatch,
      containsSpoilers,
      liked,
    } = req.body;

    if (!tmdbId || !movieTitle) {
      return res.status(400).json({ error: 'tmdbId and movieTitle are required' });
    }

    const log = await prisma.diaryLog.create({
      data: {
        userId: req.user.id,
        tmdbId: Number(tmdbId),
        movieTitle,
        posterPath: posterPath || null,
        releaseYear: releaseYear || null,
        watchedDate: watchedDate ? new Date(watchedDate) : new Date(),
        rating: rating ? Number(rating) : null,
        reviewText: reviewText || null,
        isRewatch: Boolean(isRewatch),
        containsSpoilers: Boolean(containsSpoilers),
        liked: Boolean(liked),
      },
    });

    await prisma.watchlist.deleteMany({
      where: { userId: req.user.id, tmdbId: Number(tmdbId) },
    });

    res.status(201).json(log);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save diary log' });
  }
});

router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    await prisma.diaryLog.deleteMany({
      where: { id: req.params.id, userId: req.user.id },
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete log' });
  }
});

module.exports = router;
