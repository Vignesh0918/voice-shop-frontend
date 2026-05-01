import React, { useState, useEffect } from 'react';
import { sellerService } from '../services/sellerService';
import SellerCard from '../components/seller/SellerCard';

const PublicSellersList = () => {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSellers = async () => {
      try {
        const res = await sellerService.getPublicSellers();
        setSellers(res.data);
      } catch (err) {
        console.error('Failed to load sellers');
      } finally {
        setLoading(false);
      }
    };
    fetchSellers();
  }, []);

  if (loading) return <div style={{ padding: '4rem', textAlign: 'center' }}>Discovering sellers...</div>;

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '4rem 2rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1rem' }}>Our Market Partners</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--color-text-faint)' }}>Explore collections from top-rated independent sellers.</p>
      </header>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
        gap: '2.5rem' 
      }}>
        {sellers.map(seller => (
          <SellerCard key={seller._id} seller={seller} />
        ))}
      </div>

      {sellers.length === 0 && (
        <div style={{ textAlign: 'center', padding: '6rem' }}>
          <h2>No sellers found.</h2>
          <p>Check back later for new arrivals.</p>
        </div>
      )}
    </div>
  );
};

export default PublicSellersList;
