import React, { useState, useEffect } from 'react';
import {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  freeMovieCatalog,
  getNetflixSearchUrl,
  getInternetArchiveUrl,
} from '../utils/api';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import styles from './Home.module.css';

function Home() {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const [trending, popular, topRated, upcoming] = await Promise.all([
          getTrendingMovies(),
          getPopularMovies(),
          getTopRatedMovies(),
          getUpcomingMovies(),
        ]);

        setTrendingMovies(trending.data.results);
        setPopularMovies(popular.data.results);
        setTopRatedMovies(topRated.data.results);
        setUpcomingMovies(upcoming.data.results);
      } catch (error) {
        console.error('Error fetching movies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return <div className={styles.loading}>Loading Netflix...</div>;
  }

  return (
    <div className={styles.home}>
      <Hero movie={trendingMovies[0]} />
      <div className={styles.rowsContainer}>
        <MovieRow title="Trending Now" movies={trendingMovies} loading={loading} />
        <MovieRow title="Popular" movies={popularMovies} loading={loading} />
        <MovieRow title="Top Rated" movies={topRatedMovies} loading={loading} />
        <MovieRow title="Upcoming" movies={upcomingMovies} loading={loading} />

        <div className={styles.freeSection}>
          <div className={styles.sectionHeader}>
            <h2>Free & Legal Movies</h2>
            <a
              href="https://archive.org/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.archiveLink}
            >
              Browse Internet Archive
            </a>
          </div>

          <div className={styles.freeGrid}>
            {freeMovieCatalog.map((movie) => (
              <div className={styles.freeCard} key={movie.title}>
                <span className={styles.freeBadge}>Free</span>
                <h3>{movie.title}</h3>
                <p>
                  {movie.year} • {movie.description}
                </p>
                <div className={styles.freeActions}>
                  <a
                    href={getNetflixSearchUrl(movie.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.netflixButton}
                  >
                    Netflix Search
                  </a>
                  <a
                    href={getInternetArchiveUrl(movie.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.archiveButton}
                  >
                    Internet Archive
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
