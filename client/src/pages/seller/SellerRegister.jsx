import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { sellerService } from '../../services/sellerService';
import useAuthStore from '../../store/authSlice';
import styles from './SellerRegister.module.css';
import { CircleDollarSign, Globe, BarChart3 } from 'lucide-react';

const SellerRegister = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [sellerStatus, setSellerStatus] = useState(null);
  const { user, fetchMe } = useAuthStore();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    businessName: '',
    category: 'All',
    description: '',
    ownerName: user?.name || '',
    email: user?.email || '',
    phone: '',
    upiId: '',
    bankAccount: '',
    gstNumber: ''
  });

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const res = await sellerService.getMe();
        if (res.data) {
          const status = res.data.status;
          setSellerStatus(status);
          if (status === 'approved') {
            navigate('/seller/dashboard', { replace: true });
          }
        }
      } catch (err) {
        // No seller profile yet
      }
    };
    if (user) checkStatus();
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await sellerService.register(formData);
      toast.success('Registration submitted for review!');
      setSellerStatus('pending');
      fetchMe(); // Refresh user data to get seller context
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  if (sellerStatus === 'pending') {
    return (
      <div className={styles.container}>
        <div className={styles.statusContainer}>
          <span className={styles.statusIcon}>⏳</span>
          <h1>Application Under Review</h1>
          <p>We've received your application to become a seller. Our team is currently reviewing your details.</p>
          <div style={{ marginTop: '2rem' }}>
            <span className={styles.pendingBadge}>Status: Pending Review</span>
          </div>
          <button 
            className={`${styles.btn} ${styles.btnSecondary}`} 
            style={{ marginTop: '3rem' }}
            onClick={() => navigate('/')}
          >
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  if (sellerStatus === 'approved') {
    return (
      <div className={styles.container}>
        <div className={styles.statusContainer}>
          <span className={styles.statusIcon}>✅</span>
          <h1>Welcome, Partner!</h1>
          <p>Your seller account is active. You can now start listing your products and reach thousands of customers.</p>
          <button 
            className={`${styles.btn} ${styles.btnPrimary}`} 
            style={{ marginTop: '3rem' }}
            onClick={() => navigate('/seller/dashboard')}
          >
            Go to Seller Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <h1>Start Selling on VoiceShop</h1>
        <p>Join the future of voice-commerce and grow your business with us.</p>
      </div>

      <div className={styles.benefits}>
        <div className={styles.benefitCard}>
          <div className={styles.benefitIcon}>
            <CircleDollarSign size={24} />
          </div>
          <h3>Zero Fees</h3>
          <p>Start listing with zero upfront costs or subscription fees.</p>
        </div>
        <div className={styles.benefitCard}>
          <div className={styles.benefitIcon}>
            <Globe size={24} />
          </div>
          <h3>Reach More</h3>
          <p>Get discovered by thousands of active shoppers daily.</p>
        </div>
        <div className={styles.benefitCard}>
          <div className={styles.benefitIcon}>
            <BarChart3 size={24} />
          </div>
          <h3>Smart Tools</h3>
          <p>Manage inventory, orders, and sales with ease.</p>
        </div>
      </div>

      <div className={styles.stepper}>
        <div className={`${styles.step} ${step >= 1 ? styles.stepActive : ''} ${step > 1 ? styles.stepCompleted : ''}`}>1</div>
        <div className={`${styles.step} ${step >= 2 ? styles.stepActive : ''} ${step > 2 ? styles.stepCompleted : ''}`}>2</div>
        <div className={`${styles.step} ${step >= 3 ? styles.stepActive : ''} ${step > 3 ? styles.stepCompleted : ''}`}>3</div>
        <div className={`${styles.step} ${step >= 4 ? styles.stepActive : ''}`}>4</div>
      </div>

      <div className={styles.formCard}>
        {step === 1 && (
          <div className="step-content">
            <h2>Business Details</h2>
            <div className={styles.formGroup}>
              <label>Business Name</label>
              <input 
                type="text" name="businessName" value={formData.businessName} 
                onChange={handleChange} className={styles.input} placeholder="e.g. Trendy Collections"
              />
            </div>
            <div className={styles.formGroup}>
              <label>Category</label>
              <select name="category" value={formData.category} onChange={handleChange} className={styles.input}>
                <option value="All">All Categories</option>
                <option value="Clothing">Clothing</option>
                <option value="Footwear">Footwear</option>
                <option value="Accessories">Accessories</option>
                <option value="Jewelry">Jewelry</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label>Description</label>
              <textarea 
                name="description" value={formData.description} 
                onChange={handleChange} className={`${styles.input} ${styles.textarea}`}
                placeholder="Tell us about your business..."
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="step-content">
            <h2>Contact Information</h2>
            <div className={styles.formGroup}>
              <label>Owner Name</label>
              <input 
                type="text" name="ownerName" value={formData.ownerName} 
                onChange={handleChange} className={styles.input}
              />
            </div>
            <div className={styles.formGroup}>
              <label>Email Address</label>
              <input 
                type="email" name="email" value={formData.email} 
                onChange={handleChange} className={styles.input}
              />
            </div>
            <div className={styles.formGroup}>
              <label>Phone Number</label>
              <input 
                type="text" name="phone" value={formData.phone} 
                onChange={handleChange} className={styles.input}
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="step-content">
            <h2>Payment & Tax Details</h2>
            <div className={styles.formGroup}>
              <label>UPI ID</label>
              <input 
                type="text" name="upiId" value={formData.upiId} 
                onChange={handleChange} className={styles.input} placeholder="yourname@upi"
              />
            </div>
            <div className={styles.formGroup}>
              <label>Bank Account / IFSC</label>
              <input 
                type="text" name="bankAccount" value={formData.bankAccount} 
                onChange={handleChange} className={styles.input}
              />
            </div>
            <div className={styles.formGroup}>
              <label>GST Number (Optional)</label>
              <input 
                type="text" name="gstNumber" value={formData.gstNumber} 
                onChange={handleChange} className={styles.input}
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="step-content">
            <h2>Review Your Details</h2>
            <div className={styles.reviewSection}>
              <div className={styles.reviewItem}>
                <span className={styles.reviewLabel}>Business</span>
                <span className={styles.reviewValue}>{formData.businessName}</span>
              </div>
              <div className={styles.reviewItem}>
                <span className={styles.reviewLabel}>Category</span>
                <span className={styles.reviewValue}>{formData.category}</span>
              </div>
              <div className={styles.reviewItem}>
                <span className={styles.reviewLabel}>Owner</span>
                <span className={styles.reviewValue}>{formData.ownerName}</span>
              </div>
              <div className={styles.reviewItem}>
                <span className={styles.reviewLabel}>Phone</span>
                <span className={styles.reviewValue}>{formData.phone}</span>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-faint)' }}>
              By submitting, you agree to our Seller Terms and Conditions.
            </p>
          </div>
        )}

        <div className={styles.actions}>
          {step > 1 && (
            <button onClick={prevStep} className={`${styles.btn} ${styles.btnSecondary}`}>
              Back
            </button>
          )}
          {step < 4 ? (
            <button onClick={nextStep} className={`${styles.btn} ${styles.btnPrimary}`} style={{ marginLeft: 'auto' }}>
              Next Step
            </button>
          ) : (
            <button onClick={handleSubmit} disabled={loading} className={`${styles.btn} ${styles.btnPrimary}`} style={{ marginLeft: 'auto' }}>
              {loading ? 'Submitting...' : 'Register as Seller'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SellerRegister;
