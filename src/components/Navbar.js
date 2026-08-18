import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiMenu, FiX } from 'react-icons/fi';
import styles from './Navbar.module.css';

function Navbar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <Link to="/" className={styles.logo}>
          <span className={styles.netflixLogo}>HELLFIRE mv</span>
        </Link>

        <div className={styles.menuIcon} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </div>

        <div className={`${styles.navMenu} ${isMenuOpen ? styles.active : ''}`}>
          <Link to="/" className={styles.navLink}>
            Home
          </Link>
          <Link to="/browse" className={styles.navLink}>
            Browse
          </Link>
          <Link to="/trending" className={styles.navLink}>
            Trending
          </Link>
          <Link to="/community" className={styles.navLink}>
            Community
          </Link>
          <Link to="/login" className={styles.loginLink}>
            Login
          </Link>
        </div>

        <form className={styles.searchForm} onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search movies, shows..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchButton}>
            <FiSearch size={20} />
          </button>
        </form>
      </div>
    </nav>
  );
}

export default Navbar;
