import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { sellerService } from '../services/sellerService';
import ProductCard from '../components/product/ProductCard';
import styles from './PublicSellerProfile.module.css';

const PublicSellerProfile = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await sellerService.getPublicProfile(id);
        setData(res.data);
      } catch (err) {
        console.error('Failed to load seller profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [id]);

  if (loading) return <div className={styles.profile}>Loading profile...</div>;
  if (!data) return <div className={styles.profile}>Seller not found.</div>;

  const { seller, products } = data;

  return (
    <div className={styles.profile}>
      <div className={styles.banner}></div>
      
      <header className={styles.header}>
        <div className={styles.logo}>
          {seller.logo ? <img src={seller.logo} alt="" /> : '🏪'}
        </div>
        <div className={styles.info}>
          <span className={styles.category}>{seller.category}</span>
          <h1>{seller.businessName}</h1>
          <p>{seller.description}</p>
          
          <div className={styles.meta}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Rating</span>
              <span className={styles.metaValue}>⭐ {seller.rating || 'New'}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Products</span>
              <span className={styles.metaValue}>{products.length}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Joined</span>
              <span className={styles.metaValue}>{new Date(seller.joinedAt).getFullYear()}</span>
            </div>
          </div>

          <button className="btn-primary" onClick={() => window.location.href = `mailto:${seller.email}`}>
            Contact Seller
          </button>
        </div>
      </header>

      <section>
        <h2 style={{ marginBottom: '2rem', fontSize: '2rem' }}>All Products from {seller.businessName}</h2>
        <div className={styles.grid}>
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
        {products.length === 0 && (
          <p style={{ textAlign: 'center', padding: '4rem', color: 'var(--color-text-faint)' }}>
            This seller hasn't listed any products yet.
          </p>
        )}
      </section>
    </div>
  );
};

export default PublicSellerProfile;
