import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { useCart } from '../../hooks/useCart';
import { useToast } from '../../hooks/useToast';
import Button from '../ui/Button';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const toast = useToast();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product._id, 1);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <Link to={`/products/${product._id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        {product.badge && <span className={styles.badge}>{product.badge}</span>}
        <img 
          src={product.images[0] || 'https://via.placeholder.com/400x500?text=No+Image'} 
          alt={product.name} 
          className={styles.image}
        />
        <div className={styles.overlay}>
          <Button 
            variant="primary" 
            fullWidth 
            onClick={handleAddToCart}
            style={{ boxShadow: 'var(--shadow-lg)' }}
          >
            <ShoppingCart size={18} />
            Quick Add
          </Button>
        </div>
      </div>

      <div className={styles.content}>
        <span className={styles.category}>{product.category}</span>
        <h3 className={styles.name}>{product.name}</h3>
        
        <div className={styles.rating}>
          <Star size={14} fill="currentColor" />
          <span>{product.rating.toFixed(1)}</span>
          <span style={{ color: 'var(--color-text-faint)', fontWeight: 400 }}>
            ({product.numReviews})
          </span>
        </div>

        <div className={styles.priceRow}>
          <span className={styles.price}>{formatCurrency(product.price)}</span>
          {product.originalPrice && (
            <span className={styles.originalPrice}>{formatCurrency(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
