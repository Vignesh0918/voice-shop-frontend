import React from 'react';
import { Link } from 'react-router-dom';
import styles from './SellerCard.module.css';

const SellerCard = ({ seller }) => {
  return (
    <Link to={`/sellers/${seller._id}`} className={styles.card}>
      <div className={styles.logo}>
        {seller.logo ? <img src={seller.logo} alt={seller.businessName} /> : '🏪'}
      </div>
      <div className={styles.content}>
        <span className={styles.category}>{seller.category}</span>
        <h3 className={styles.name}>{seller.businessName}</h3>
        <div className={styles.footer}>
          <span>⭐ {seller.rating || 'New'}</span>
          <span>{seller.totalProducts || 0} Products</span>
        </div>
      </div>
    </Link>
  );
};

export default SellerCard;
