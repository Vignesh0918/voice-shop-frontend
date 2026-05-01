import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import ProductCard from '../product/ProductCard';
import styles from './ProductResultsOverlay.module.css';

export default function ProductResultsOverlay({ intent, onClose }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (intent) {
      setIsVisible(true);
    }
  }, [intent]);

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) {
      setTimeout(onClose, 300);
    }
  };

  if (!intent) return null;

  return (
    <div className={`${styles.overlay} ${isVisible ? styles.visible : ''}`}>
      <div className={styles.header}>
        <div className={styles.titleArea}>
          <h2>Results for "{intent.query}"</h2>
          {intent.category && <span className={styles.pill}>{intent.category}</span>}
          {intent.maxPrice > 0 && <span className={styles.pill}>Under ₹{intent.maxPrice}</span>}
        </div>
        <button className={styles.closeIcon} onClick={handleClose}>
          <X size={24} />
        </button>
      </div>

      <div className={styles.grid}>
        {intent.results && intent.results.length > 0 ? (
          intent.results.map((product) => (
            <div key={product._id} className={styles.cardWrapper}>
              <ProductCard product={product} />
            </div>
          ))
        ) : (
          <div className={styles.noResults}>
            <p>No products found matching your request.</p>
          </div>
        )}
      </div>

      <div className={styles.footer}>
        <p>Vecna is showing {intent.results?.length || 0} products</p>
      </div>
    </div>
  );
}
