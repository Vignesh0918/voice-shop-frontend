import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { sellerService } from '../../services/sellerService';
import { toast } from 'react-hot-toast';
import { PlusCircle, Package, Truck, Settings } from 'lucide-react';
import styles from './SellerDashboard.module.css';

const SellerDashboard = () => {
  const [seller, setSeller] = useState(null);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalSales: 0,
    pendingOrders: 0,
    revenue: 0
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sellerRes, ordersRes, productsRes] = await Promise.all([
          sellerService.getMe(),
          sellerService.getOrders(),
          sellerService.getProducts()
        ]);

        setSeller(sellerRes.data);
        setOrders(ordersRes.data.slice(0, 5)); // Recent 5 orders

        const sellerOrders = ordersRes.data;
        const totalRev = sellerOrders.reduce((acc, order) => {
          return acc + order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        }, 0);

        setStats({
          totalProducts: productsRes.data.length,
          totalSales: sellerOrders.length,
          pendingOrders: sellerOrders.filter(o => o.status === 'Processing').length,
          revenue: totalRev
        });
      } catch (err) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return null;

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <div className={styles.title}>
          <h1>Seller Hub</h1>
          <p>Welcome back, {seller?.businessName} 👋</p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/seller/products/add')}>
          + Add New Product
        </button>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Total Products</span>
          <span className={styles.statValue}>{stats.totalProducts}</span>
          <span className={`${styles.statTrend} ${styles.positive}`}>Live on shop</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Total Sales</span>
          <span className={styles.statValue}>{stats.totalSales}</span>
          <span className={`${styles.statTrend} ${styles.positive}`}>↑ 12% this month</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Revenue</span>
          <span className={styles.statValue}>₹{stats.revenue.toLocaleString()}</span>
          <span className={`${styles.statTrend} ${styles.positive}`}>Payouts enabled</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Pending Orders</span>
          <span className={styles.statValue}>{stats.pendingOrders}</span>
          <span className={`${styles.statTrend} ${styles.negative}`}>Requires action</span>
        </div>
      </div>

      <div className={styles.mainContent}>
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2>Recent Orders</h2>
            <Link to="/seller/orders" className="link-primary">View All</Link>
          </div>
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.length > 0 ? orders.map(order => (
                  <tr key={order._id}>
                    <td>#{order._id.slice(-6)}</td>
                    <td>{order.user?.name}</td>
                    <td>₹{order.totalAmount}</td>
                    <td>
                      <span className={`${styles.status} ${order.isDelivered ? styles.shipped : styles.pending}`}>
                        {order.isDelivered ? 'Delivered' : 'Pending'}
                      </span>
                    </td>
                    <td>
                      <button className="btn-icon" onClick={() => navigate(`/seller/orders`)}>👁️</button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', padding: '3rem' }}>No orders found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2>Quick Actions</h2>
          </div>
          <div className={styles.quickActions}>
            <button className={styles.actionBtn} onClick={() => navigate('/seller/products/add')}>
              <span className={styles.actionBadge} style={{ background: '#dcfce7', color: '#166534' }}>
                <PlusCircle size={22} />
              </span>
              <span>List New Product</span>
            </button>
            <button className={styles.actionBtn} onClick={() => navigate('/seller/products')}>
              <span className={styles.actionBadge} style={{ background: '#e0f2fe', color: '#075985' }}>
                <Package size={22} />
              </span>
              <span>Manage Inventory</span>
            </button>
            <button className={styles.actionBtn} onClick={() => navigate('/seller/orders')}>
              <span className={styles.actionBadge} style={{ background: '#fef3c7', color: '#92400e' }}>
                <Truck size={22} />
              </span>
              <span>Process Orders</span>
            </button>
            <button className={styles.actionBtn} onClick={() => navigate('/seller/profile')}>
              <span className={styles.actionBadge} style={{ background: '#f5f5f5', color: '#444' }}>
                <Settings size={22} />
              </span>
              <span>Shop Settings</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
