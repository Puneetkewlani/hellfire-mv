import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchMovies } from '../utils/api';
import MovieCard from '../components/MovieCard';
import styles from './Search.module.css';

function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      if (!query) {
        setResults([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await searchMovies(query);
        setResults(response.data.results.filter((movie) => movie.poster_path));
      } catch (error) {
        console.error('Error searching movies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <div className={styles.search}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          Search Results for: <span className={styles.query}>{query}</span>
        </h1>

        {loading && <div className={styles.loading}>Searching...</div>}

        {!loading && results.length === 0 && (
          <div className={styles.noResults}>
            No movies found for "{query}". Try searching for another title.
          </div>
        )}

        {!loading && results.length > 0 && (
          <>
            <p className={styles.resultCount}>Found {results.length} results</p>
            <div className={styles.grid}>
              {results.map((movie) => (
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

export default Search;
