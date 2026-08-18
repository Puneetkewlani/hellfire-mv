import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Auth.module.css';

const Auth = ({ mode = 'login' }) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  });

  const isLogin = mode === 'login';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(
      isLogin
        ? 'Login request submitted. Connect this form to your backend or auth service.'
        : 'Registration request submitted. Connect this form to your backend or auth service.'
    );
  };

  return (
    <div className={styles.pageShell}>
      <div className={styles.backdrop} />

      <div className={styles.authCard}>
        <div className={styles.brandRow}>
          <Link to="/" className={styles.brand}>HELLFIRE mv</Link>
          <span className={styles.badge}>{isLogin ? 'Sign In' : 'Register'}</span>
        </div>

        <h1>{isLogin ? 'Welcome back' : 'Create your account'}</h1>
        <p className={styles.subtitle}>
          {isLogin
            ? 'Sign in to continue your watchlist and community activity.'
            : 'Join the community and discover your next obsession.'}
        </p>

        <form className={styles.form} onSubmit={handleSubmit}>
          {!isLogin && (
            <label className={styles.field}>
              <span>Full name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
              />
            </label>
          )}

          <label className={styles.field}>
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="name@example.com"
              required
            />
          </label>

          <label className={styles.field}>
            <span>Password</span>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
          </label>

          {isLogin && (
            <div className={styles.metaRow}>
              <label className={styles.checkboxRow}>
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <button type="button" className={styles.textButton}>
                Forgot password?
              </button>
            </div>
          )}

          <button type="submit" className={styles.primaryButton}>
            {isLogin ? 'Sign In' : 'Create account'}
          </button>
        </form>

        <div className={styles.switchRow}>
          <span>{isLogin ? 'New to HELLFIRE mv?' : 'Already have an account?'}</span>
          <Link to={isLogin ? '/register' : '/login'} className={styles.switchLink}>
            {isLogin ? 'Register now' : 'Login'}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Auth;
