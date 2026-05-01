import { useState, useEffect } from 'react';
import { Eye, Truck, CheckCircle, XCircle, Clock } from 'lucide-react';
import { orderService } from '../../services/orderService';
import { formatCurrency } from '../../utils/formatCurrency';
import { useToast } from '../../hooks/useToast';
import Spinner from '../../components/ui/Spinner';
import styles from './AdminDashboard.module.css';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await orderService.getAllOrders();
      setOrders(res.data);
    } catch (err) {
      toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await orderService.updateOrderStatus(id, status);
      toast.success(`Order marked as ${status}`);
      fetchOrders();
    } catch (err) {
      toast.error("Status update failed");
    }
  };

  return (
    <div className={styles.adminPage}>
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <h1 className={styles.title}>Orders Management</h1>
        <p style={{ color: 'var(--color-text-faint)' }}>Track and manage all customer orders</p>
      </div>

      {loading ? <Spinner text="Loading orders..." /> : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order._id}>
                  <td style={{ fontWeight: 700 }}>#{order._id.slice(-8).toUpperCase()}</td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span>{order.user?.name}</span>
                      <span style={{ fontSize: '11px', color: 'var(--color-text-faint)' }}>{order.user?.email}</span>
                    </div>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td style={{ fontWeight: 600 }}>{formatCurrency(order.totalAmount)}</td>
                  <td>
                    <span style={{ 
                      padding: '4px 10px', 
                      borderRadius: 'var(--radius-full)', 
                      fontSize: '11px', 
                      fontWeight: 700,
                      background: 'var(--color-primary-light)',
                      color: 'var(--color-primary-dark)',
                      textTransform: 'uppercase'
                    }}>
                      {order.status}
                    </span>
                  </td>
                  <td className={styles.actions}>
                    <button 
                      title="View Details"
                      style={{ background: 'none', border: 'none', color: 'var(--color-text-faint)', cursor: 'pointer' }}
                      onClick={() => toast.info(`Viewing order ${order._id}`)}
                    >
                      <Eye size={18} />
                    </button>
                    {order.status === 'Processing' && (
                      <button 
                        title="Mark as Shipped"
                        style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer' }}
                        onClick={() => handleStatusUpdate(order._id, 'Shipped')}
                      >
                        <Truck size={18} />
                      </button>
                    )}
                    {order.status === 'Shipped' && (
                      <button 
                        title="Mark as Delivered"
                        style={{ background: 'none', border: 'none', color: 'var(--color-success)', cursor: 'pointer' }}
                        onClick={() => handleStatusUpdate(order._id, 'Delivered')}
                      >
                        <CheckCircle size={18} />
                      </button>
                    )}
                    {order.status !== 'Cancelled' && (
                      <button 
                        title="Cancel Order"
                        style={{ background: 'none', border: 'none', color: 'var(--color-error)', cursor: 'pointer' }}
                        onClick={() => handleStatusUpdate(order._id, 'Cancelled')}
                      >
                        <XCircle size={18} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
