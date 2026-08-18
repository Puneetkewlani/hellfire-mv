import React, { useState } from 'react';
import styles from './Community.module.css';

const initialPosts = [
  {
    id: 1,
    user: 'Ava',
    movie: 'Dune: Part Two',
    rating: 5,
    comment: 'The visuals were stunning and the action felt huge. One of the best sci-fi movies this year.',
    likes: 24,
  },
  {
    id: 2,
    user: 'Noah',
    movie: 'Spider-Man: Across the Spider-Verse',
    rating: 5,
    comment: 'The animation is incredible and the soundtrack hits perfectly. I would watch it again instantly.',
    likes: 18,
  },
  {
    id: 3,
    user: 'Mia',
    movie: 'The Batman',
    rating: 4,
    comment: 'Dark, moody, and very intense. The atmosphere is phenomenal.',
    likes: 12,
  },
];

function Community() {
  const [posts, setPosts] = useState(initialPosts);
  const [form, setForm] = useState({
    user: '',
    movie: '',
    rating: 5,
    comment: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.user.trim() || !form.movie.trim() || !form.comment.trim()) {
      return;
    }

    const newPost = {
      id: Date.now(),
      user: form.user.trim(),
      movie: form.movie.trim(),
      rating: Number(form.rating),
      comment: form.comment.trim(),
      likes: 0,
    };

    setPosts((prev) => [newPost, ...prev]);
    setForm({ user: '', movie: '', rating: 5, comment: '' });
  };

  return (
    <div className={styles.communityPage}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>Community</p>
        <h1>Movie talk and ratings</h1>
        <p className={styles.subtitle}>
          Share what you watched, rate it, and discover what the community is buzzing about.
        </p>
      </div>

      <div className={styles.content}>
        <form className={styles.formCard} onSubmit={handleSubmit}>
          <h2>Post your review</h2>

          <div className={styles.fieldRow}>
            <label>
              Your name
              <input
                type="text"
                name="user"
                value={form.user}
                onChange={handleChange}
                placeholder="Enter your name"
              />
            </label>

            <label>
              Movie
              <input
                type="text"
                name="movie"
                value={form.movie}
                onChange={handleChange}
                placeholder="Movie title"
              />
            </label>
          </div>

          <label>
            Rating
            <select name="rating" value={form.rating} onChange={handleChange}>
              <option value={5}>5 - Excellent</option>
              <option value={4}>4 - Good</option>
              <option value={3}>3 - Average</option>
              <option value={2}>2 - Weak</option>
              <option value={1}>1 - Bad</option>
            </select>
          </label>

          <label>
            Review
            <textarea
              name="comment"
              value={form.comment}
              onChange={handleChange}
              placeholder="What did you like or dislike?"
              rows="5"
            />
          </label>

          <button type="submit" className={styles.submitButton}>
            Share review
          </button>
        </form>

        <div className={styles.postsSection}>
          <h2>Latest community reviews</h2>

          {posts.map((post) => (
            <article className={styles.postCard} key={post.id}>
              <div className={styles.postHeader}>
                <div>
                  <h3>{post.user}</h3>
                  <span>{post.movie}</span>
                </div>
                <div className={styles.ratingBadge}>{post.rating}/5</div>
              </div>

              <p className={styles.comment}>{post.comment}</p>

              <div className={styles.postFooter}>
                <span>👍 {post.likes} likes</span>
                <button type="button" className={styles.likeButton}>
                  Like
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Community;
