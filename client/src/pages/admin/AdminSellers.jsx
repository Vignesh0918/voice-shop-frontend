import React, { useState, useEffect } from 'react';
import { sellerService } from '../../services/sellerService';
import { toast } from 'react-hot-toast';
import SellerBadge from '../../components/seller/SellerBadge';
import styles from './AdminDashboard.module.css'; // Reusing admin styles

const AdminSellers = () => {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSellers();
  }, []);

  const fetchSellers = async () => {
    try {
      const res = await sellerService.getAllSellers();
      setSellers(res.data);
    } catch (err) {
      toast.error('Failed to fetch sellers');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await sellerService.updateStatus(id, status);
      toast.success(`Seller ${status}`);
      fetchSellers();
    } catch (err) {
      toast.error('Status update failed');
    }
  };

  if (loading) return <div style={{ padding: '4rem' }}>Loading sellers...</div>;

  return (
    <div className={styles.adminPage}>
      <h1 className={styles.title}>Seller Management</h1>
      
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Business Name</th>
              <th>Owner</th>
              <th>Category</th>
              <th>Joined</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sellers.map(seller => (
              <tr key={seller._id}>
                <td style={{ fontWeight: 700 }}>{seller.businessName}</td>
                <td>
                  {seller.ownerName}
                  <br />
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-text-faint)' }}>{seller.email}</span>
                </td>
                <td>{seller.category}</td>
                <td>{new Date(seller.joinedAt).toLocaleDateString()}</td>
                <td>
                  <SellerBadge status={seller.status} />
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {seller.status === 'pending' && (
                      <>
                        <button 
                          className="btn-primary" 
                          style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', background: '#10b981' }}
                          onClick={() => handleStatusUpdate(seller._id, 'approved')}
                        >
                          Approve
                        </button>
                        <button 
                          className="btn-primary" 
                          style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', background: '#ef4444' }}
                          onClick={() => handleStatusUpdate(seller._id, 'rejected')}
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {seller.status === 'approved' && (
                      <button 
                        className="btn-primary" 
                        style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', background: '#f59e0b' }}
                        onClick={() => handleStatusUpdate(seller._id, 'suspended')}
                      >
                        Suspend
                      </button>
                    )}
                    {seller.status === 'suspended' && (
                      <button 
                        className="btn-primary" 
                        style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', background: '#10b981' }}
                        onClick={() => handleStatusUpdate(seller._id, 'approved')}
                      >
                        Re-activate
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminSellers;
