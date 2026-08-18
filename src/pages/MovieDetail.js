import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiPlay } from 'react-icons/fi';
import {
  getMovieDetails,
  getMovieRecommendations,
  IMAGE_BASE_URL,
  getStreamingProviderUrl,
  getInternetArchiveUrl,
} from '../utils/api';
import MovieCard from '../components/MovieCard';
import styles from './MovieDetail.module.css';

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [notified, setNotified] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const [movieData, recData] = await Promise.all([
          getMovieDetails(id),
          getMovieRecommendations(id),
        ]);
        setMovie(movieData.data);
        setRecommendations(recData.data.results.slice(0, 10));
      } catch (error) {
        console.error('Error fetching movie details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  if (!movie) {
    return <div className={styles.notFound}>Movie not found</div>;
  }

  const backdropPath = movie.backdrop_path
    ? `${IMAGE_BASE_URL}${movie.backdrop_path}`
    : null;

  const trailerVideo = movie.videos?.results?.find((video) => video.type === 'Trailer');
  const providerResults =
    movie['watch/providers']?.results?.US ||
    movie['watch/providers']?.results?.GB ||
    movie['watch/providers']?.results?.IN ||
    {};

  const allProviders = [
    ...(providerResults.flatrate || []),
    ...(providerResults.rent || []),
    ...(providerResults.buy || []),
  ];

  const matchedProvider =
    allProviders.find((provider) => provider.provider_name?.toLowerCase().includes('netflix')) ||
    allProviders[0];

  const streamUrl = matchedProvider
    ? getStreamingProviderUrl(movie.title, matchedProvider.provider_name)
    : null;

  const notifyMe = () => setNotified(true);

  return (
    <div className={styles.detail}>
      <Link to="/" className={styles.backButton}>
        <FiArrowLeft size={24} /> Back to Home
      </Link>

      <div
        className={styles.heroSection}
        style={
          backdropPath
            ? { backgroundImage: `url(${backdropPath})` }
            : { backgroundColor: '#333' }
        }
      >
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>{movie.title}</h1>
          <div className={styles.metadata}>
            <span className={styles.rating}>⭐ {movie.vote_average?.toFixed(1)}/10</span>
            <span className={styles.releaseDate}>
              {new Date(movie.release_date).getFullYear()}
            </span>
            <span className={styles.runtime}>{movie.runtime} min</span>
          </div>
          <p className={styles.overview}>{movie.overview}</p>
          <div className={styles.heroButtons}>
            {streamUrl ? (
              <a
                href={streamUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.trailerButton} ${styles.netflixLink}`}
              >
                {matchedProvider?.provider_name || 'Watch Now'}
              </a>
            ) : (
              <button type="button" className={`${styles.trailerButton} ${styles.notifyButton}`} onClick={notifyMe}>
                {notified ? 'We will notify you' : 'Notify me'}
              </button>
            )}

            {trailerVideo && (
              <button type="button" className={styles.trailerButton} onClick={() => setTrailerOpen(true)}>
                <FiPlay size={20} /> Watch Trailer
              </button>
            )}

            <a
              href={getInternetArchiveUrl(movie.title)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.trailerButton} ${styles.archiveLink}`}
            >
              Internet Archive
            </a>
          </div>
        </div>
      </div>

      <div className={styles.infoSection}>
        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <h3>Genres</h3>
            <p>{movie.genres?.map((g) => g.name).join(', ')}</p>
          </div>
          <div className={styles.infoItem}>
            <h3>Language</h3>
            <p>{movie.original_language?.toUpperCase()}</p>
          </div>
          <div className={styles.infoItem}>
            <h3>Status</h3>
            <p>{movie.status}</p>
          </div>
          <div className={styles.infoItem}>
            <h3>Budget</h3>
            <p>${movie.budget?.toLocaleString() || 'N/A'}</p>
          </div>
        </div>

        <div className={styles.watchSection}>
          <h2>Where to Watch</h2>
          <div className={styles.watchLinks}>
            {streamUrl ? (
              <a
                href={streamUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.watchLink} ${styles.netflixLink}`}
              >
                {matchedProvider?.provider_name || 'Watch Now'}
              </a>
            ) : (
              <button type="button" className={`${styles.watchLink} ${styles.notifyButton}`} onClick={notifyMe}>
                {notified ? 'We will notify you' : 'Notify me'}
              </button>
            )}

            <a
              href={getInternetArchiveUrl(movie.title)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.watchLink} ${styles.archiveLink}`}
            >
              Internet Archive
            </a>
          </div>
        </div>
      </div>

      {trailerOpen && trailerVideo && (
        <div className={styles.trailerModal} onClick={() => setTrailerOpen(false)}>
          <div className={styles.trailerModalContent} onClick={(event) => event.stopPropagation()}>
            <button type="button" className={styles.closeButton} onClick={() => setTrailerOpen(false)}>
              ×
            </button>
            <iframe
              src={`https://www.youtube.com/embed/${trailerVideo.key}?autoplay=1&rel=0`}
              title={`${movie.title} trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className={styles.trailerFrame}
            />
          </div>
        </div>
      )}

      {movie.credits?.cast?.length > 0 && (
        <div className={styles.castSection}>
          <h2>Cast</h2>
          <div className={styles.castList}>
            {movie.credits.cast.slice(0, 6).map((actor) => (
              <div key={actor.id} className={styles.castMember}>
                {actor.profile_path && (
                  <img
                    src={`${IMAGE_BASE_URL}${actor.profile_path}`}
                    alt={actor.name}
                    className={styles.castImage}
                  />
                )}
                <div className={styles.castInfo}>
                  <p className={styles.actorName}>{actor.name}</p>
                  <p className={styles.character}>{actor.character}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {recommendations.length > 0 && (
        <div className={styles.recommendationsSection}>
          <h2>You Might Also Like</h2>
          <div className={styles.recommendationsGrid}>
            {recommendations.map((rec) => (
              <div key={rec.id} className={styles.recommendationItem}>
                <MovieCard movie={rec} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieDetail;
