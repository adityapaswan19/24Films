const express = require('express');
const prisma = require('../db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticateToken, async (req, res) => {
  try {
    const items = await prisma.watchlist.findMany({
      where: { userId: req.user.id },
      orderBy: { addedAt: 'desc' },
    });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load watchlist' });
  }
});

router.post('/toggle', authenticateToken, async (req, res) => {
  try {
    const { tmdbId, movieTitle, posterPath, releaseYear } = req.body;
    const numericId = Number(tmdbId);

    const existing = await prisma.watchlist.findUnique({
      where: { userId_tmdbId: { userId: req.user.id, tmdbId: numericId } },
    });

    if (existing) {
      await prisma.watchlist.delete({ where: { id: existing.id } });
      return res.json({ inWatchlist: false });
    }

    await prisma.watchlist.create({
      data: {
        userId: req.user.id,
        tmdbId: numericId,
        movieTitle,
        posterPath: posterPath || null,
        releaseYear: releaseYear || null,
      },
    });

    res.json({ inWatchlist: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to toggle watchlist' });
  }
});

module.exports = router;
