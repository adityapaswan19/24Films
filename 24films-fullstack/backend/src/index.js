require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const movieRoutes = require('./routes/movies');
const diaryRoutes = require('./routes/diary');
const watchlistRoutes = require('./routes/watchlist');
const listRoutes = require('./routes/lists');
const posterRoutes = require('./routes/posters');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '5mb' }));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', tmdbConfigured: Boolean(process.env.TMDB_API_KEY) });
});

app.use('/api/auth', authRoutes);
app.use('/api/movies', movieRoutes);
app.use('/api/diary', diaryRoutes);
app.use('/api/watchlist', watchlistRoutes);
app.use('/api/lists', listRoutes);
app.use('/api/posters', posterRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`24Films API running on http://localhost:${PORT}`);
});
