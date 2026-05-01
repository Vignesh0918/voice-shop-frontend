import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Truck, ShieldCheck, RefreshCw, Mic, ArrowRight } from 'lucide-react';
import { productService } from '../services/productService';
import Button from '../components/ui/Button';
import ProductGrid from '../components/product/ProductGrid';
import ProductCarousel from '../components/product/ProductCarousel';
import styles from './Home.module.css';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [featured, newest] = await Promise.all([
          productService.getProducts({ limit: 4, sort: 'top_rated' }),
          productService.getProducts({ limit: 8, sort: 'newest' }),
        ]);
        setFeaturedProducts(featured.data.products);
        setNewArrivals(newest.data.products);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const categories = [
    { name: 'Clothing', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600' },
    { name: 'Footwear', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600' },
    { name: 'Accessories', image: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=600' },
    { name: 'Jewelry', image: 'https://images.unsplash.com/photo-1515562141589-67f0d569b6b3?w=600' },
  ];

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <motion.div
          className={styles.heroContent}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.heroSubtitle}>Premium Collection 2026</span>
          <h1 className={styles.heroTitle}>Elegance In Every <span>Command.</span></h1>
          <p className={styles.heroDescription}>
            Discover luxury fashion curated for the modern minimalist.
            Experience seamless shopping powered by AI voice technology.
          </p>
          <div className={styles.heroButtons}>
            <Button size="lg" onClick={() => navigate('/products')}>Shop Collection</Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/products?category=Clothing')}>New Arrivals</Button>
          </div>
        </motion.div>
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200"
          alt="Luxury fashion"
          className={styles.heroImage}
        />
      </section>

      {/* Trust Badges */}
      <section className={styles.section}>
        <div className={styles.trustBadges}>
          <div className={styles.badge}>
            <div className={styles.badgeIcon}><Truck size={24} /></div>
            <div>
              <h4 style={{ fontSize: '15px' }}>Free Shipping</h4>
              <p style={{ fontSize: '13px', color: 'var(--color-text-faint)' }}>On orders over $500</p>
            </div>
          </div>
          <div className={styles.badge}>
            <div className={styles.badgeIcon}><ShieldCheck size={24} /></div>
            <div>
              <h4 style={{ fontSize: '15px' }}>Secure Payment</h4>
              <p style={{ fontSize: '13px', color: 'var(--color-text-faint)' }}>100% Secure Transaction</p>
            </div>
          </div>
          <div className={styles.badge}>
            <div className={styles.badgeIcon}><RefreshCw size={24} /></div>
            <div>
              <h4 style={{ fontSize: '15px' }}>Easy Returns</h4>
              <p style={{ fontSize: '13px', color: 'var(--color-text-faint)' }}>30-day return policy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.section}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-8)' }}>
          <div>
            <span className={styles.heroSubtitle}>Our Favorites</span>
            <h2 className={styles.voiceTitle} style={{ fontSize: '36px' }}>Featured Products</h2>
          </div>
          <Link to="/products" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--color-primary)', fontWeight: 600 }}>
            View All <ArrowRight size={18} />
          </Link>
        </div>
        <ProductGrid products={featuredProducts} loading={loading} />
      </section>

      {/* Category Strip */}
      <section className={styles.section}>
        <div className={styles.categories}>
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              className={styles.categoryCard}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => navigate(`/products?category=${cat.name}`)}
            >
              <img src={cat.image} alt={cat.name} className={styles.categoryImage} />
              <div className={styles.categoryOverlay}>
                <h3 className={styles.categoryName}>{cat.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Voice CTA Banner */}
      <section className={styles.section}>
        <motion.div
          className={styles.voiceBanner}
          whileInView={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.95 }}
          viewport={{ once: true }}
        >
          <div style={{ background: 'var(--color-primary)', color: '#1C1C1E', padding: 'var(--space-4)', borderRadius: 'var(--radius-full)', marginBottom: 'var(--space-4)' }}>
            <Mic size={32} />
          </div>
          <h2 className={styles.voiceTitle}>"Hey VoiceShop, show me premium accessories under $200"</h2>
          <p className={styles.heroDescription} style={{ color: 'rgba(255,255,255,0.7)' }}>
            Shop smarter, not harder. Our real-time voice assistant understands your style and
            helps you find exactly what you're looking for.
          </p>
          <Button variant="primary" size="lg">Try Shopping by Voice</Button>
        </motion.div>
      </section>

      {/* New Arrivals Carousel */}
      <section className={styles.section}>
        <ProductCarousel products={newArrivals} title="New Arrivals" />
      </section>
    </div>
  );
}
