const express = require('express');
const prisma = require('../db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticateToken, async (req, res) => {
  try {
    const records = await prisma.customPoster.findMany({
      where: { userId: req.user.id },
    });
    const map = {};
    for (const r of records) {
      map[r.tmdbId] = r.customPoster;
    }
    res.json(map);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch custom posters' });
  }
});

router.put('/:tmdbId', authenticateToken, async (req, res) => {
  try {
    const tmdbId = Number(req.params.tmdbId);
    const { customPoster } = req.body;

    if (!customPoster || typeof customPoster !== 'string') {
      return res.status(400).json({ error: 'customPoster URL or path is required' });
    }

    const saved = await prisma.customPoster.upsert({
      where: { userId_tmdbId: { userId: req.user.id, tmdbId } },
      update: { customPoster: customPoster.trim() },
      create: {
        userId: req.user.id,
        tmdbId,
        customPoster: customPoster.trim(),
      },
    });

    res.json({ tmdbId, customPoster: saved.customPoster });
  } catch (err) {
    console.error('Save custom poster error:', err);
    res.status(500).json({ error: 'Failed to save custom poster' });
  }
});

router.delete('/:tmdbId', authenticateToken, async (req, res) => {
  try {
    const tmdbId = Number(req.params.tmdbId);
    await prisma.customPoster.deleteMany({
      where: { userId: req.user.id, tmdbId },
    });
    res.json({ tmdbId, reset: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to reset custom poster' });
  }
});

module.exports = router;
