import React from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import MovieCard from './MovieCard';
import styles from './MovieRow.module.css';

function MovieRow({ title, movies, loading }) {
  const handleScroll = (direction) => {
    const container = document.getElementById(`row-${title}`);
    const scrollAmount = 400;
    if (direction === 'left') {
      container.scrollLeft -= scrollAmount;
    } else {
      container.scrollLeft += scrollAmount;
    }
  };

  if (loading) {
    return <div className={styles.rowLoading}>{title} Loading...</div>;
  }

  return (
    <div className={styles.row}>
      <h2 className={styles.rowTitle}>{title}</h2>
      <div className={styles.rowContainer}>
        <button
          className={`${styles.arrowButton} ${styles.left}`}
          onClick={() => handleScroll('left')}
        >
          <FiChevronLeft size={32} />
        </button>

        <div className={styles.rowMovies} id={`row-${title}`}>
          {movies.map((movie) => (
            <div key={movie.id} className={styles.movieItem}>
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>

        <button
          className={`${styles.arrowButton} ${styles.right}`}
          onClick={() => handleScroll('right')}
        >
          <FiChevronRight size={32} />
        </button>
      </div>
    </div>
  );
}

export default MovieRow;
