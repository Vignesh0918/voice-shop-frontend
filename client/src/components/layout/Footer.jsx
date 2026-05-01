import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import { generalService } from '../../services/generalService';
import { toast } from 'react-hot-toast';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      const res = await generalService.subscribeNewsletter(email);
      toast.success(res.message || 'Subscribed successfully!');
      setEmail('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Subscription failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Link to="/" className={styles.logo}>
            Voice<span>Shop</span>
          </Link>
          <p className={styles.description}>
            Experience the future of fashion with VoiceShop. Premium curated collections 
            delivered to your doorstep, powered by cutting-edge voice commerce.
          </p>
          <div className={styles.socials}>
            <a href="#" className={styles.link}><Instagram size={20} /></a>
            <a href="#" className={styles.link}><Twitter size={20} /></a>
            <a href="#" className={styles.link}><Facebook size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className={styles.title}>Shop</h4>
          <div className={styles.links}>
            <Link to="/products?category=Clothing" className={styles.link}>Clothing</Link>
            <Link to="/products?category=Footwear" className={styles.link}>Footwear</Link>
            <Link to="/products?category=Accessories" className={styles.link}>Accessories</Link>
            <Link to="/products?category=Jewelry" className={styles.link}>Jewelry</Link>
          </div>
        </div>

        <div>
          <h4 className={styles.title}>Company</h4>
          <div className={styles.links}>
            <Link to="/about" className={styles.link}>About Us</Link>
            <Link to="/contact" className={styles.link}>Contact</Link>
            <Link to="/careers" className={styles.link}>Careers</Link>
            <Link to="/blog" className={styles.link}>Blog</Link>
          </div>
        </div>

        <div className={styles.newsletter}>
          <h4 className={styles.title}>Stay in the Loop</h4>
          <p className={styles.description}>
            Subscribe to receive updates, access to exclusive deals, and more.
          </p>
          <form className={styles.form} onSubmit={handleSubmit}>
            <input 
              type="email" 
              placeholder="Your email address" 
              className={styles.input} 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button iconOnly variant="primary" type="submit" disabled={loading}>
              <ArrowRight size={18} />
            </Button>
          </form>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>&copy; {currentYear} VoiceShop. All rights reserved.</p>
        <div className={styles.links} style={{ flexDirection: 'row', gap: 'var(--space-6)' }}>
          <Link to="/privacy" className={styles.link}>Privacy Policy</Link>
          <Link to="/terms" className={styles.link}>Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
