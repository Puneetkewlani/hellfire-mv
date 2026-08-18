import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IMAGE_BASE_URL } from '../utils/api';
import styles from './MovieCard.module.css';

function MovieCard({ movie }) {
  const [isHovered, setIsHovered] = useState(false);

  const posterPath = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : 'https://via.placeholder.com/300x450?text=No+Image';

  return (
    <Link to={`/movie/${movie.id}`} style={{ textDecoration: 'none' }}>
      <div
        className={styles.movieCard}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img src={posterPath} alt={movie.title} className={styles.poster} />
        {isHovered && (
          <div className={styles.overlay}>
            <div className={styles.content}>
              <h3 className={styles.title}>{movie.title}</h3>
              <p className={styles.rating}>⭐ {movie.vote_average?.toFixed(1)}</p>
              <p className={styles.overview}>{movie.overview?.substring(0, 100)}...</p>
              <button className={styles.playButton}>▶ Play</button>
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}

export default MovieCard;
