import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import styles from './Cart.module.css';

export default function Cart() {
  const { items, loading, total, itemCount } = useCart();

  if (loading && items.length === 0) {
    return <Spinner fullPage text="Updating your cart..." />;
  }

  return (
    <div className={styles.cartPage}>
      <h1 className={styles.title}>Your Shopping Cart</h1>

      {items.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <ShoppingBag size={64} />
          </div>
          <div>
            <h2>Your cart is empty</h2>
            <p style={{ color: 'var(--color-text-muted)', marginTop: 'var(--space-2)' }}>
              Looks like you haven't added anything to your cart yet.
            </p>
          </div>
          <Button size="lg" onClick={() => window.location.href = '/products'}>
            Continue Shopping
          </Button>
        </div>
      ) : (
        <div className={styles.layout}>
          <div className={styles.itemsList}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border)' }}>
              <span style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase' }}>Product</span>
              <span style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase' }}>Subtotal</span>
            </div>
            {items.map((item) => (
              <CartItem key={item._id} item={item} />
            ))}
            
            <Link to="/products" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginTop: 'var(--space-8)', color: 'var(--color-text-muted)', fontSize: '14px' }}>
              <ArrowLeft size={16} />
              Continue Shopping
            </Link>
          </div>

          <aside>
            <CartSummary total={total} itemCount={itemCount} />
          </aside>
        </div>
      )}
    </div>
  );
}
