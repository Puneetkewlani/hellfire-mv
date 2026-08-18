import React from 'react';
import { Link } from 'react-router-dom';
import { FiPlay, FiInfo, FiExternalLink } from 'react-icons/fi';
import { IMAGE_BASE_URL, getNetflixSearchUrl } from '../utils/api';
import styles from './Hero.module.css';

function Hero({ movie }) {
  if (!movie) {
    return <div className={styles.heroLoading}>Loading...</div>;
  }

  const backdropPath = movie.backdrop_path
    ? `${IMAGE_BASE_URL}${movie.backdrop_path}`
    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';

  const watchNowUrl = getNetflixSearchUrl(movie.title);

  return (
    <div
      className={styles.hero}
      style={{
        backgroundImage: `url(${backdropPath})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className={styles.heroOverlay}></div>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>{movie.title}</h1>
        <p className={styles.heroOverview}>{movie.overview}</p>
        <div className={styles.heroStats}>
          <span className={styles.rating}>⭐ {movie.vote_average?.toFixed(1)}/10</span>
          <span className={styles.releaseDate}>
            {new Date(movie.release_date).getFullYear()}
          </span>
        </div>
        <div className={styles.heroButtons}>
          <a
            href={watchNowUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.watchNowButton}
          >
            <FiExternalLink size={20} /> Watch Now
          </a>
          <Link to={`/movie/${movie.id}`}>
            <button className={styles.playButton}>
              <FiPlay size={20} /> Play
            </button>
          </Link>
          <Link to={`/movie/${movie.id}`}>
            <button className={styles.infoButton}>
              <FiInfo size={20} /> More Info
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Hero;
