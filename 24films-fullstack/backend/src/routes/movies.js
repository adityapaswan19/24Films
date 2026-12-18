const express = require('express');
const tmdb = require('../services/tmdb');
const prisma = require('../db');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/trending', async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const data = await tmdb.getTrendingMovies(page);
    res.json(data);
  } catch (err) {
    console.error('TMDB Trending Error:', err.response?.data || err.message);
    res.status(500).json({ error: 'Failed to fetch trending movies from TMDB' });
  }
});

router.get('/popular', async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const data = await tmdb.getPopularMovies(page);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch popular movies' });
  }
});

router.get('/search', async (req, res) => {
  try {
    const query = req.query.q;
    if (!query) return res.json({ results: [] });
    const data = await tmdb.searchMovies(query, Number(req.query.page) || 1);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Movie search failed' });
  }
});

router.get('/:tmdbId', optionalAuth, async (req, res) => {
  try {
    const tmdbId = Number(req.params.tmdbId);
    const movie = await tmdb.getMovieDetails(tmdbId);

    const logs = await prisma.diaryLog.findMany({
      where: { tmdbId },
      include: { user: { select: { id: true, username: true, avatarUrl: true } } },
      orderBy: { createdAt: 'desc' },
      take: 25,
    });

    const ratings = logs.filter((l) => l.rating !== null).map((l) => l.rating);
    const avgRating = ratings.length
      ? Number((ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(2))
      : null;

    let userState = null;
    if (req.user) {
      const [inWatchlist, userLogs, customPosterRec] = await Promise.all([
        prisma.watchlist.findUnique({
          where: { userId_tmdbId: { userId: req.user.id, tmdbId } },
        }),
        prisma.diaryLog.findMany({
          where: { userId: req.user.id, tmdbId },
          orderBy: { watchedDate: 'desc' },
        }),
        prisma.customPoster.findUnique({
          where: { userId_tmdbId: { userId: req.user.id, tmdbId } },
        }),
      ]);
      userState = {
        inWatchlist: Boolean(inWatchlist),
        watched: userLogs.length > 0,
        liked: userLogs.some((l) => l.liked),
        latestRating: userLogs.find((l) => l.rating !== null)?.rating || null,
        customPoster: customPosterRec?.customPoster || null,
        logs: userLogs,
      };
    }

    res.json({
      movie,
      community: {
        logs,
        totalLogs: logs.length,
        avgRating,
      },
      userState,
    });
  } catch (err) {
    console.error('Movie Detail Error:', err.message);
    res.status(500).json({ error: 'Failed to load movie details' });
  }
});

module.exports = router;
