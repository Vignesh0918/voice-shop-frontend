import React from 'react';
import styles from './SellerBadge.module.css';

const SellerBadge = ({ status }) => {
  const getStatusClass = () => {
    switch (status) {
      case 'approved': return styles.approved;
      case 'pending': return styles.pending;
      case 'rejected': return styles.rejected;
      case 'suspended': return styles.suspended;
      default: return '';
    }
  };

  return (
    <span className={`${styles.badge} ${getStatusClass()}`}>
      {status}
    </span>
  );
};

export default SellerBadge;
