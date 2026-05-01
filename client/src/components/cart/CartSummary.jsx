import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Truck } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import Button from '../ui/Button';
import styles from './CartSummary.module.css';

export default function CartSummary({ total, itemCount }) {
  const navigate = useNavigate();
  const shipping = total > 500 ? 0 : 25;
  const tax = total * 0.08;
  const grandTotal = total + shipping + tax;

  return (
    <div className={styles.summary}>
      <h3 className={styles.title}>Order Summary</h3>
      
      <div className={styles.row}>
        <span>Subtotal ({itemCount} items)</span>
        <span>{formatCurrency(total)}</span>
      </div>
      
      <div className={styles.row}>
        <span>Shipping</span>
        <span>{shipping === 0 ? 'FREE' : formatCurrency(shipping)}</span>
      </div>

      <div className={styles.row}>
        <span>Estimated Tax</span>
        <span>{formatCurrency(tax)}</span>
      </div>

      {shipping === 0 && (
        <div className={styles.freeShipping}>
          <Truck size={16} />
          <span>You qualify for FREE shipping!</span>
        </div>
      )}

      <div className={styles.totalRow}>
        <span>Total</span>
        <span>{formatCurrency(grandTotal)}</span>
      </div>

      <Button 
        variant="primary" 
        fullWidth 
        size="lg" 
        onClick={() => navigate('/checkout')}
      >
        Proceed to Checkout
      </Button>

      <div className={styles.divider}></div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: '12px', color: 'var(--color-text-faint)' }}>
        <ShieldCheck size={14} />
        <span>Secure checkout powered by VoiceShop</span>
      </div>
    </div>
  );
}
