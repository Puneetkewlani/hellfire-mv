import React, { useState, useEffect } from 'react';
import { getGenres, getMoviesByGenre } from '../utils/api';
import MovieCard from '../components/MovieCard';
import styles from './Browse.module.css';

function Browse() {
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await getGenres();
        setGenres(response.data.genres);
        setSelectedGenre(response.data.genres[0]?.id);
      } catch (error) {
        console.error('Error fetching genres:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGenres();
  }, []);

  useEffect(() => {
    const fetchMoviesByGenre = async () => {
      if (!selectedGenre) return;

      try {
        setLoading(true);
        const response = await getMoviesByGenre(selectedGenre);
        setMovies(response.data.results.filter((movie) => movie.poster_path));
      } catch (error) {
        console.error('Error fetching movies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMoviesByGenre();
  }, [selectedGenre]);

  return (
    <div className={styles.browse}>
      <div className={styles.container}>
        <h1 className={styles.title}>Browse Movies</h1>

        <div className={styles.genreFilters}>
          {genres.map((genre) => (
            <button
              key={genre.id}
              className={`${styles.genreButton} ${
                selectedGenre === genre.id ? styles.active : ''
              }`}
              onClick={() => setSelectedGenre(genre.id)}
            >
              {genre.name}
            </button>
          ))}
        </div>

        {loading && <div className={styles.loading}>Loading movies...</div>}

        {!loading && movies.length === 0 && (
          <div className={styles.noResults}>No movies found in this genre.</div>
        )}

        {!loading && movies.length > 0 && (
          <>
            <p className={styles.resultCount}>{movies.length} movies found</p>
            <div className={styles.grid}>
              {movies.map((movie) => (
                <div key={movie.id} className={styles.gridItem}>
                  <MovieCard movie={movie} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Browse;
