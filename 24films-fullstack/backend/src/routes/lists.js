const express = require('express');
const prisma = require('../db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticateToken, async (req, res) => {
  try {
    const lists = await prisma.filmList.findMany({
      where: { userId: req.user.id },
      include: { items: { orderBy: { position: 'asc' } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json(lists);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load lists' });
  }
});

router.post('/', authenticateToken, async (req, res) => {
  try {
    const { title, description, isRanked } = req.body;
    if (!title) return res.status(400).json({ error: 'List title is required' });

    const list = await prisma.filmList.create({
      data: {
        userId: req.user.id,
        title,
        description: description || '',
        isRanked: Boolean(isRanked),
      },
      include: { items: true },
    });
    res.status(201).json(list);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create list' });
  }
});

router.post('/:listId/items', authenticateToken, async (req, res) => {
  try {
    const { tmdbId, movieTitle, posterPath, releaseYear } = req.body;
    const list = await prisma.filmList.findFirst({
      where: { id: req.params.listId, userId: req.user.id },
      include: { items: true },
    });
    if (!list) return res.status(404).json({ error: 'List not found' });

    const item = await prisma.listItem.upsert({
      where: { listId_tmdbId: { listId: list.id, tmdbId: Number(tmdbId) } },
      update: {},
      create: {
        listId: list.id,
        tmdbId: Number(tmdbId),
        movieTitle,
        posterPath: posterPath || null,
        releaseYear: releaseYear || null,
        position: list.items.length + 1,
      },
    });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add film to list' });
  }
});

module.exports = router;
