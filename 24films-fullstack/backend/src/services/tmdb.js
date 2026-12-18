const axios = require('axios');

const TMDB_BASE = 'https://api.themoviedb.org/3';
const IMAGE_BASE = 'https://image.tmdb.org/t/p';

const tmdbClient = axios.create({
  baseURL: TMDB_BASE,
  params: {
    api_key: process.env.TMDB_API_KEY,
    language: 'en-US',
  },
});

function resolvePosterUrl(posterPath) {
  if (!posterPath) return null;
  if (posterPath.startsWith('http://') || posterPath.startsWith('https://') || posterPath.startsWith('data:')) {
    return posterPath;
  }
  return `${IMAGE_BASE}/w500${posterPath}`;
}

function formatMovie(m) {
  return {
    tmdbId: m.id,
    title: m.title,
    originalTitle: m.original_title,
    overview: m.overview,
    releaseDate: m.release_date,
    releaseYear: m.release_date ? m.release_date.slice(0, 4) : 'N/A',
    posterPath: m.poster_path,
    defaultPosterPath: m.poster_path,
    posterUrl: resolvePosterUrl(m.poster_path),
    backdropUrl: m.backdrop_path ? `${IMAGE_BASE}/original${m.backdrop_path}` : null,
    voteAverage: m.vote_average,
    voteCount: m.vote_count,
    genres: m.genres || [],
    runtime: m.runtime || null,
    tagline: m.tagline || '',
  };
}

async function getTrendingMovies(page = 1) {
  const { data } = await tmdbClient.get('/trending/movie/week', { params: { page } });
  return {
    results: data.results.map(formatMovie),
    page: data.page,
    totalPages: data.total_pages,
  };
}

async function getPopularMovies(page = 1) {
  const { data } = await tmdbClient.get('/movie/popular', { params: { page } });
  return {
    results: data.results.map(formatMovie),
    page: data.page,
    totalPages: data.total_pages,
  };
}

async function searchMovies(query, page = 1) {
  const { data } = await tmdbClient.get('/search/movie', {
    params: { query, page, include_adult: false },
  });
  return {
    results: data.results.map(formatMovie),
    page: data.page,
    totalPages: data.total_pages,
  };
}

async function getMovieDetails(tmdbId) {
  const { data } = await tmdbClient.get(`/movie/${tmdbId}`, {
    params: {
      append_to_response: 'credits,videos,similar,images',
      include_image_language: 'en,null',
    },
  });

  const director = data.credits?.crew?.find((c) => c.job === 'Director');
  const cast = (data.credits?.cast || []).slice(0, 12).map((actor) => ({
    id: actor.id,
    name: actor.name,
    character: actor.character,
    profileUrl: actor.profile_path ? `${IMAGE_BASE}/w185${actor.profile_path}` : null,
  }));

  const alternatePosters = (data.images?.posters || []).slice(0, 24).map((p) => ({
    filePath: p.file_path,
    url: `${IMAGE_BASE}/w500${p.file_path}`,
    aspectRatio: p.aspect_ratio,
    language: p.iso_639_1 || 'textless',
    voteAverage: p.vote_average,
  }));

  return {
    ...formatMovie(data),
    director: director ? { id: director.id, name: director.name } : null,
    cast,
    alternatePosters,
    similar: (data.similar?.results || []).slice(0, 6).map(formatMovie),
  };
}

module.exports = {
  getTrendingMovies,
  getPopularMovies,
  searchMovies,
  getMovieDetails,
  resolvePosterUrl,
};
