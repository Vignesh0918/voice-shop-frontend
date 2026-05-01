import { Link } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';

export default function OrderSuccess() {
  const orderNumber = Math.floor(Math.random() * 900000000) + 100000000;

  return (
    <div style={{ 
      maxWidth: '600px', 
      margin: 'var(--space-16) auto', 
      padding: 'var(--space-12) var(--space-6)',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 'var(--space-6)'
    }}>
      <div style={{ color: 'var(--color-success)', marginBottom: 'var(--space-4)' }}>
        <CheckCircle size={84} />
      </div>
      
      <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '48px' }}>Thank You!</h1>
      <p style={{ fontSize: '18px', color: 'var(--color-text-muted)' }}>
        Your order has been placed successfully. We've sent a confirmation email to your registered address.
      </p>

      <div style={{ 
        background: 'var(--color-surface-alt)', 
        padding: 'var(--space-6)', 
        borderRadius: 'var(--radius-lg)', 
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ textAlign: 'left' }}>
          <p style={{ fontSize: '12px', color: 'var(--color-text-faint)', textTransform: 'uppercase', fontWeight: 700 }}>Order Number</p>
          <p style={{ fontSize: '20px', fontWeight: 700 }}>#{orderNumber}</p>
        </div>
        <Package size={32} color="var(--color-primary)" />
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-4)', width: '100%', marginTop: 'var(--space-4)' }}>
        <Button fullWidth onClick={() => window.location.href = '/'}>
          Return Home
        </Button>
        <Button variant="secondary" fullWidth onClick={() => window.location.href = '/products'}>
          Continue Shopping <ArrowRight size={18} />
        </Button>
      </div>

      <p style={{ fontSize: '14px', color: 'var(--color-text-faint)' }}>
        Need help? <Link to="/contact" style={{ color: 'var(--color-primary)' }}>Contact our support team</Link>
      </p>
    </div>
  );
}
