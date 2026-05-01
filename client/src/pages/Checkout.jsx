import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight, ArrowLeft, CreditCard, Wallet, Truck } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useToast } from '../hooks/useToast';
import { orderService } from '../services/orderService';
import Button from '../components/ui/Button';
import styles from './Checkout.module.css';

export default function Checkout() {
  const navigate = useNavigate();
  const toast = useToast();
  const { items, total, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    phone: '',
    paymentMethod: 'Card'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await orderService.placeOrder({
        shippingAddress: {
          fullName: formData.fullName,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          postalCode: formData.postalCode,
          phone: formData.phone
        },
        paymentMethod: formData.paymentMethod
      });
      toast.success("Order placed successfully!");
      clearCart();
      navigate('/order-success');
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { n: 1, label: 'Contact' },
    { n: 2, label: 'Shipping' },
    { n: 3, label: 'Payment' },
    { n: 4, label: 'Review' }
  ];

  return (
    <div className={styles.checkoutPage}>
      <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '36px', marginBottom: 'var(--space-8)' }}>Checkout</h1>

      <div className={styles.stepper}>
        {steps.map((s) => (
          <div key={s.n} className={`${styles.step} ${step === s.n ? styles.stepActive : ''} ${step > s.n ? styles.stepCompleted : ''}`}>
            <div className={styles.stepDot}>
              {step > s.n ? <Check size={16} /> : s.n}
            </div>
            <span className={styles.stepLabel}>{s.label}</span>
          </div>
        ))}
      </div>

      <div className={styles.layout}>
        <div className={styles.formSection}>
          {step === 1 && (
            <div className="animate-fadeIn">
              <h2 style={{ marginBottom: 'var(--space-6)' }}>Contact Information</h2>
              <div className={styles.formGrid}>
                <div className={styles.fullWidth}>
                  <label className={styles.label}>Email Address</label>
                  <input type="email" name="email" className={styles.input} value={formData.email} onChange={handleChange} />
                </div>
                <div className={styles.fullWidth}>
                  <label className={styles.label}>Full Name</label>
                  <input type="text" name="fullName" className={styles.input} value={formData.fullName} onChange={handleChange} />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fadeIn">
              <h2 style={{ marginBottom: 'var(--space-6)' }}>Shipping Address</h2>
              <div className={styles.formGrid}>
                <div className={styles.fullWidth}>
                  <label className={styles.label}>Street Address</label>
                  <input type="text" name="address" className={styles.input} value={formData.address} onChange={handleChange} />
                </div>
                <div>
                  <label className={styles.label}>City</label>
                  <input type="text" name="city" className={styles.input} value={formData.city} onChange={handleChange} />
                </div>
                <div>
                  <label className={styles.label}>State / Province</label>
                  <input type="text" name="state" className={styles.input} value={formData.state} onChange={handleChange} />
                </div>
                <div>
                  <label className={styles.label}>Postal Code</label>
                  <input type="text" name="postalCode" className={styles.input} value={formData.postalCode} onChange={handleChange} />
                </div>
                <div>
                  <label className={styles.label}>Phone Number</label>
                  <input type="tel" name="phone" className={styles.input} value={formData.phone} onChange={handleChange} />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-fadeIn">
              <h2 style={{ marginBottom: 'var(--space-6)' }}>Payment Method</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <div 
                  className={`${styles.paymentOption} ${formData.paymentMethod === 'Card' ? styles.paymentActive : ''}`}
                  onClick={() => setFormData({ ...formData, paymentMethod: 'Card' })}
                >
                  <CreditCard size={24} />
                  <div>
                    <p style={{ fontWeight: 600 }}>Credit or Debit Card</p>
                    <p style={{ fontSize: '12px', color: 'var(--color-text-faint)' }}>Visa, Mastercard, Amex</p>
                  </div>
                </div>
                <div 
                  className={`${styles.paymentOption} ${formData.paymentMethod === 'UPI' ? styles.paymentActive : ''}`}
                  onClick={() => setFormData({ ...formData, paymentMethod: 'UPI' })}
                >
                  <Wallet size={24} />
                  <div>
                    <p style={{ fontWeight: 600 }}>UPI / Net Banking</p>
                    <p style={{ fontSize: '12px', color: 'var(--color-text-faint)' }}>Google Pay, PhonePe, etc.</p>
                  </div>
                </div>
                <div 
                  className={`${styles.paymentOption} ${formData.paymentMethod === 'COD' ? styles.paymentActive : ''}`}
                  onClick={() => setFormData({ ...formData, paymentMethod: 'COD' })}
                >
                  <Truck size={24} />
                  <div>
                    <p style={{ fontWeight: 600 }}>Cash on Delivery</p>
                    <p style={{ fontSize: '12px', color: 'var(--color-text-faint)' }}>Pay when your order arrives</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="animate-fadeIn">
              <h2 style={{ marginBottom: 'var(--space-6)' }}>Review Your Order</h2>
              <div style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                <p style={{ fontWeight: 700, fontSize: '14px', textTransform: 'uppercase', marginBottom: 'var(--space-2)' }}>Shipping To</p>
                <p style={{ color: 'var(--color-text-muted)' }}>{formData.fullName}</p>
                <p style={{ color: 'var(--color-text-muted)' }}>{formData.address}, {formData.city}</p>
                <p style={{ color: 'var(--color-text-muted)' }}>{formData.state} - {formData.postalCode}</p>
              </div>
              <div>
                <p style={{ fontWeight: 700, fontSize: '14px', textTransform: 'uppercase', marginBottom: 'var(--space-2)' }}>Payment Method</p>
                <p style={{ color: 'var(--color-text-muted)' }}>{formData.paymentMethod}</p>
              </div>
            </div>
          )}

          <div className={styles.actions}>
            {step > 1 ? (
              <Button variant="secondary" onClick={handleBack} disabled={loading}>
                <ArrowLeft size={18} /> Back
              </Button>
            ) : <div />}
            
            {step < 4 ? (
              <Button onClick={handleNext}>
                Next <ArrowRight size={18} />
              </Button>
            ) : (
              <Button onClick={handleSubmit} loading={loading}>
                Place Order
              </Button>
            )}
          </div>
        </div>

        <aside>
          <div className={styles.formSection} style={{ padding: 'var(--space-6)' }}>
            <h3 style={{ marginBottom: 'var(--space-4)' }}>Your Order</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {items.map(item => (
                <div key={item._id} style={{ display: 'flex', gap: 'var(--space-3)' }}>
                  <img src={item.product?.images[0]} style={{ width: '50px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '14px', fontWeight: 600 }}>{item.product?.name}</p>
                    <p style={{ fontSize: '12px', color: 'var(--color-text-faint)' }}>Qty: {item.quantity}</p>
                  </div>
                  <p style={{ fontSize: '14px', fontWeight: 600 }}>${(item.product?.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 'var(--space-6)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '18px', marginTop: 'var(--space-2)' }}>
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
