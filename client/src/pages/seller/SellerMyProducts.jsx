import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { sellerService } from '../../services/sellerService';
import { toast } from 'react-hot-toast';
import styles from './SellerMyProducts.module.css';

const SellerMyProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await sellerService.getProducts();
      setProducts(res.data);
    } catch (err) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await sellerService.deleteProduct(id);
        toast.success('Product deleted');
        setProducts(products.filter(p => p._id !== id));
      } catch (err) {
        toast.error('Delete failed');
      }
    }
  };

  if (loading) return <div className={styles.container}>Loading products...</div>;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>My Inventory</h1>
          <p>You have {products.length} products listed in your shop.</p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/seller/products/add')}>
          + Add New Product
        </button>
      </header>

      {products.length > 0 ? (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product._id}>
                  <td>
                    <div className={styles.productInfo}>
                      <img src={product.images[0]} alt="" className={styles.productImg} />
                      <div>
                        <p className={styles.productName}>{product.name}</p>
                        <span className={styles.productMeta}>{product.category}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 700 }}>₹{product.price}</div>
                    {product.originalPrice && (
                      <span style={{ textDecoration: 'line-through', fontSize: '0.8rem', color: 'var(--color-text-faint)' }}>
                        ₹{product.originalPrice}
                      </span>
                    )}
                  </td>
                  <td>
                    <span style={{ 
                      color: product.stock < 10 ? '#ef4444' : 'inherit',
                      fontWeight: product.stock < 10 ? 700 : 500
                    }}>
                      {product.stock} units
                    </span>
                  </td>
                  <td>
                    <span className={`${styles.badge} ${product.approvedByAdmin ? styles.status_live : styles.status_pending}`}>
                      {product.approvedByAdmin ? 'Live' : 'Pending'}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button className={styles.actionBtn} onClick={() => navigate(`/seller/products/edit/${product._id}`)}>✏️</button>
                      <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => handleDelete(product._id)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>📦</span>
          <h2>No Products Yet</h2>
          <p>Start your selling journey by listing your first product today.</p>
          <button 
            className="btn-primary" 
            style={{ marginTop: '2rem' }}
            onClick={() => navigate('/seller/products/add')}
          >
            Create My First Listing
          </button>
        </div>
      )}
    </div>
  );
};

export default SellerMyProducts;
