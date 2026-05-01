import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, User, LogOut, Menu } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import styles from './Navbar.module.css';
import { useState } from 'react';

export default function Navbar({ onMenuClick }) {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const [searchValue, setSearchValue] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchValue.trim();
    if (query) {
      navigate(`/products?search=${encodeURIComponent(query)}`);
    } else {
      navigate('/products');
    }
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setSearchValue(val);
    
    // Auto-reset when empty
    if (val.trim() === '' && location.pathname === '/products') {
      navigate('/products');
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={styles.navbar}>
      <div className={styles.left}>
        <button className={styles.iconBtn} onClick={onMenuClick} aria-label="Open menu">
          <Menu size={24} />
        </button>
        <Link to="/" className={styles.logo}>
          Voice<span>Shop</span>
        </Link>
        <div className={styles.navLinks}>
          <Link to="/" className={`${styles.navLink} ${isActive('/') ? styles.navLinkActive : ''}`}>
            Home
          </Link>
          <Link to="/products" className={`${styles.navLink} ${isActive('/products') ? styles.navLinkActive : ''}`}>
            Shop
          </Link>
          <Link 
            to={user?.isSeller ? "/seller/dashboard" : "/become-seller"} 
            className={`${styles.navLink} ${isActive(user?.isSeller ? "/seller/dashboard" : "/become-seller") ? styles.navLinkActive : ''}`}
          >
            Sell
          </Link>
          {isAdmin && (
            <Link to="/admin" className={`${styles.navLink} ${isActive('/admin') ? styles.navLinkActive : ''}`} style={{ color: 'var(--color-primary)', fontWeight: 700 }}>
              Admin Panel
            </Link>
          )}
        </div>
      </div>

      <form className={styles.searchBar} onSubmit={handleSearch}>
        <Search size={18} className={styles.searchIcon} />
        <input
          type="text"
          placeholder="Search for premium fashion..."
          className={styles.searchInput}
          value={searchValue}
          onChange={handleInputChange}
        />
      </form>

      <div className={styles.right}>
        <div className={styles.actions}>
          <Link to="/cart" className={styles.iconBtn} title="Shopping cart">
            <ShoppingBag size={20} />
            {itemCount > 0 && <span className={styles.badge}>{itemCount}</span>}
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/profile" className={styles.iconBtn} title="Your profile">
                <User size={20} />
              </Link>
              <button className={styles.iconBtn} onClick={logout} title="Logout">
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <Link to="/login" className={styles.iconBtn} title="Login">
              <User size={20} />
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
