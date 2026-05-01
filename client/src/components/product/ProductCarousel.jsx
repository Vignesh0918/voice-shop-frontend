import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';
import styles from './ProductCarousel.module.css';

export default function ProductCarousel({ products, title }) {
  const trackRef = useRef(null);

  const scroll = (direction) => {
    if (trackRef.current) {
      const scrollAmount = 300;
      trackRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className={styles.carousel}>
      {title && <h2 style={{ marginBottom: 'var(--space-8)', padding: '0 var(--space-4)' }}>{title}</h2>}
      
      <button className={`${styles.nav} ${styles.prev}`} onClick={() => scroll('left')}>
        <ChevronLeft size={24} />
      </button>
      
      <div className={styles.track} ref={trackRef}>
        {products.map((product) => (
          <div key={product._id} className={styles.item}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      <button className={`${styles.nav} ${styles.next}`} onClick={() => scroll('right')}>
        <ChevronRight size={24} />
      </button>
    </div>
  );
}
