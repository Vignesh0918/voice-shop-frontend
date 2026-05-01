import { useState, useEffect } from 'react';
import { Package, User as UserIcon, LogOut, Settings, ChevronRight } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { orderService } from '../services/orderService';
import { formatCurrency } from '../utils/formatCurrency';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import EditProfileModal from '../components/profile/EditProfileModal';
import styles from './Profile.module.css';

export default function Profile() {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await orderService.getMyOrders();
        setOrders(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <Spinner fullPage text="Loading your profile..." />;

  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'processing': return styles.processing;
      case 'shipped': return styles.shipped;
      case 'delivered': return styles.delivered;
      default: return styles.processing;
    }
  };

  return (
    <div className={styles.profilePage}>
      <div className={styles.header}>
        <div className={styles.avatar}>
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className={styles.title}>{user?.name}</h1>
          <p className={styles.email}>{user?.email}</p>
          <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-4)' }}>
            <Button variant="secondary" size="sm" onClick={logout}>
              <LogOut size={16} /> Logout
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setIsEditModalOpen(true)}>
              <Settings size={16} /> Edit Profile
            </Button>
          </div>
        </div>
      </div>

      <EditProfileModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
      />

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Order History</h2>
        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 'var(--space-12) 0', color: 'var(--color-text-faint)' }}>
            <Package size={48} style={{ marginBottom: 'var(--space-4)', opacity: 0.5 }} />
            <p>You haven't placed any orders yet.</p>
          </div>
        ) : (
          <div>
            {orders.map((order) => (
              <div key={order._id} className={styles.orderCard}>
                <div style={{ display: 'flex', gap: 'var(--space-6)', alignItems: 'center' }}>
                  <div style={{ background: 'var(--color-surface-alt)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)' }}>
                    <Package size={24} />
                  </div>
                  <div>
                    <p style={{ fontWeight: 700 }}>Order #{order._id.slice(-8).toUpperCase()}</p>
                    <p style={{ fontSize: '13px', color: 'var(--color-text-faint)' }}>
                      Placed on {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: 'var(--space-8)', alignItems: 'center' }}>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontWeight: 700 }}>{formatCurrency(order.totalAmount)}</p>
                    <p style={{ fontSize: '13px', color: 'var(--color-text-faint)' }}>{order.items.length} items</p>
                  </div>
                  <span className={`${styles.status} ${getStatusClass(order.status)}`}>
                    {order.status}
                  </span>
                  <ChevronRight size={20} color="var(--color-text-faint)" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
