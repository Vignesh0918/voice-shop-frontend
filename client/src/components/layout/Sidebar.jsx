import { Link, useLocation } from 'react-router-dom';
import { X, Home, ShoppingBag, Layers, User, Settings, Info, MessageSquare, LayoutDashboard, Package, ListOrdered } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import styles from './Sidebar.module.css';

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  const { user, isAdmin } = useAuth();

  const isActive = (path) => location.pathname === path;

  const links = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Shop All', path: '/products', icon: ShoppingBag },
    { label: 'Categories', path: '#', icon: Layers, sub: true },
  ];

  const adminLinks = [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { label: 'Products', path: '/admin/products', icon: Package },
    { label: 'Orders', path: '/admin/orders', icon: ListOrdered },
  ];

  return (
    <>
      <div 
        className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`} 
        onClick={onClose} 
      />
      <aside className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.header}>
          <div className={styles.logo}>
            Voice<span>Shop</span>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.section}>
            <p className={styles.sectionTitle}>Main Menu</p>
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className={`${styles.navLink} ${isActive(link.path) ? styles.active : ''}`}
                onClick={onClose}
              >
                <link.icon size={20} />
                {link.label}
              </Link>
            ))}
          </div>

          <div className={styles.section}>
            <p className={styles.sectionTitle}>Categories</p>
            <Link to="/products?category=Clothing" className={styles.navLink} onClick={onClose}>Clothing</Link>
            <Link to="/products?category=Footwear" className={styles.navLink} onClick={onClose}>Footwear</Link>
            <Link to="/products?category=Accessories" className={styles.navLink} onClick={onClose}>Accessories</Link>
            <Link to="/products?category=Jewelry" className={styles.navLink} onClick={onClose}>Jewelry</Link>
          </div>

          {isAdmin && (
            <div className={styles.section}>
              <p className={styles.sectionTitle}>Admin</p>
              {adminLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`${styles.navLink} ${isActive(link.path) ? styles.active : ''}`}
                  onClick={onClose}
                >
                  <link.icon size={20} />
                  {link.label}
                </Link>
              ))}
            </div>
          )}

          <div className={styles.section}>
            <p className={styles.sectionTitle}>Support</p>
            <Link to="/about" className={styles.navLink} onClick={onClose}><Info size={20} /> About</Link>
            <Link to="/contact" className={styles.navLink} onClick={onClose}><MessageSquare size={20} /> Contact</Link>
          </div>
        </div>

        <div className={styles.footer}>
          {user ? (
            <Link to="/profile" className={styles.navLink} onClick={onClose}>
              <User size={20} />
              {user.name}
            </Link>
          ) : (
            <Link to="/login" className={styles.navLink} onClick={onClose}>
              <User size={20} />
              Login / Register
            </Link>
          )}
        </div>
      </aside>
    </>
  );
}
