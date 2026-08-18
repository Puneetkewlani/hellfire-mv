import axios from 'axios';

const API_KEY = process.env.REACT_APP_TMDB_API_KEY || 'e8b8e21d90e6b97fa9f0a41f1aa85e2d';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

// Get trending movies
export const getTrendingMovies = () => {
  return api.get('/trending/movie/week');
};

// Get popular movies
export const getPopularMovies = () => {
  return api.get('/movie/popular');
};

// Get top rated movies
export const getTopRatedMovies = () => {
  return api.get('/movie/top_rated');
};

// Get upcoming movies
export const getUpcomingMovies = () => {
  return api.get('/movie/upcoming');
};

// Get movies by genre
export const getMoviesByGenre = (genreId) => {
  return api.get('/discover/movie', {
    params: {
      with_genres: genreId,
    },
  });
};

// Search movies
export const searchMovies = (query) => {
  return api.get('/search/movie', {
    params: {
      query: query,
    },
  });
};

// Get movie details
export const getMovieDetails = (movieId) => {
  return api.get(`/movie/${movieId}`, {
    params: {
      append_to_response: 'videos,credits,watch/providers',
    },
  });
};

// Get movie recommendations
export const getMovieRecommendations = (movieId) => {
  return api.get(`/movie/${movieId}/recommendations`);
};

// Get genres
export const getGenres = () => {
  return api.get('/genre/movie/list');
};

export const getNetflixSearchUrl = (title) => {
  return `https://www.netflix.com/search?q=${encodeURIComponent(title)}`;
};

export const getStreamingProviderUrl = (title, providerName = 'Netflix') => {
  const query = encodeURIComponent(title);
  const normalized = providerName.toLowerCase();

  if (normalized.includes('netflix')) {
    return `https://www.netflix.com/search?q=${query}`;
  }

  if (normalized.includes('prime')) {
    return `https://www.primevideo.com/search/ref=atv_nb_sr?phrase=${query}`;
  }

  if (normalized.includes('disney')) {
    return `https://www.disneyplus.com/search?q=${query}`;
  }

  if (normalized.includes('apple')) {
    return `https://tv.apple.com/search?term=${query}`;
  }

  return `https://www.google.com/search?q=${encodeURIComponent(`${title} ${providerName} streaming`)}`;
};

export const getInternetArchiveUrl = (title) => {
  return `https://archive.org/search?query=${encodeURIComponent(`${title} movie`)}`;
};

export const freeMovieCatalog = [
  {
    title: 'Nosferatu',
    year: '1922',
    description: 'Classic vampire horror',
  },
  {
    title: 'The Cabinet of Dr. Caligari',
    year: '1920',
    description: 'Expressionist masterpiece',
  },
  {
    title: 'Psycho',
    year: '1960',
    description: 'Suspense and psychological terror',
  },
  {
    title: 'The General',
    year: '1926',
    description: 'Silent comedy adventure',
  },
  {
    title: 'The Gold Rush',
    year: '1925',
    description: 'Charlie Chaplin classic',
  },
  {
    title: 'The Kid',
    year: '1921',
    description: 'Timeless silent film',
  },
];

export { IMAGE_BASE_URL };
