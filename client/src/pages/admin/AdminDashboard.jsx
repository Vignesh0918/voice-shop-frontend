import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { DollarSign, ShoppingBag, Package, Users, ArrowUpRight } from 'lucide-react';
import { orderService } from '../../services/orderService';
import { productService } from '../../services/productService';
import { formatCurrency } from '../../utils/formatCurrency';
import Spinner from '../../components/ui/Spinner';
import styles from './AdminDashboard.module.css';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    revenue: 0,
    orders: 0,
    products: 0,
    users: 0,
    pendingSellers: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersRes, productsRes, sellersRes] = await Promise.all([
          orderService.getAllOrders(),
          productService.getProducts({ limit: 1000 }),
          import('../../services/sellerService').then(m => m.sellerService.getAllSellers())
        ]);
        
        const allOrders = ordersRes.data;
        const totalRevenue = allOrders.reduce((sum, o) => sum + o.totalAmount, 0);
        
        setStats({
          revenue: totalRevenue,
          orders: allOrders.length,
          products: productsRes.data.total,
          users: [...new Set(allOrders.map(o => o.user?._id))].length,
          pendingSellers: sellersRes.data.filter(s => s.status === 'pending').length
        });
        
        setRecentOrders(allOrders.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const chartData = [
    { name: 'Mon', sales: 4000 },
    { name: 'Tue', sales: 3000 },
    { name: 'Wed', sales: 2000 },
    { name: 'Thu', sales: 2780 },
    { name: 'Fri', sales: 1890 },
    { name: 'Sat', sales: 2390 },
    { name: 'Sun', sales: 3490 },
  ];

  if (loading) return <Spinner fullPage text="Loading dashboard data..." />;

  return (
    <div className={styles.adminPage}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
        <h1 className={styles.title}>Admin Dashboard</h1>
        <p style={{ color: 'var(--color-text-faint)' }}>{new Date().toDateString()}</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className={styles.statLabel}>Total Revenue</span>
            <DollarSign size={20} color="var(--color-primary)" />
          </div>
          <p className={styles.statValue}>{formatCurrency(stats.revenue)}</p>
          <p style={{ fontSize: '12px', color: 'var(--color-success)', display: 'flex', alignItems: 'center' }}>
            <ArrowUpRight size={14} /> +12% from last month
          </p>
        </div>
        <div className={styles.statCard}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className={styles.statLabel}>Orders</span>
            <ShoppingBag size={20} color="var(--color-primary)" />
          </div>
          <p className={styles.statValue}>{stats.orders}</p>
          <p style={{ fontSize: '12px', color: 'var(--color-success)', display: 'flex', alignItems: 'center' }}>
            <ArrowUpRight size={14} /> +5.4% from last month
          </p>
        </div>
        <div className={styles.statCard}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className={styles.statLabel}>Products</span>
            <Package size={20} color="var(--color-primary)" />
          </div>
          <p className={styles.statValue}>{stats.products}</p>
          <p style={{ fontSize: '12px', color: 'var(--color-text-faint)' }}>Across 4 categories</p>
        </div>
        <div className={styles.statCard} onClick={() => navigate('/admin/sellers')} style={{ cursor: 'pointer' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className={styles.statLabel}>Pending Sellers</span>
            <Users size={20} color="var(--color-primary)" />
          </div>
          <p className={styles.statValue}>{stats.pendingSellers}</p>
          <p style={{ fontSize: '12px', color: 'var(--color-warning)', display: 'flex', alignItems: 'center' }}>
            Needs Review
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-8)', marginBottom: 'var(--space-12)' }}>
        <div className={styles.statCard} style={{ height: '400px' }}>
          <h3 style={{ marginBottom: 'var(--space-6)' }}>Sales Performance</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--color-text-faint)' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--color-text-faint)' }} />
              <Tooltip 
                cursor={{ fill: 'var(--color-surface-alt)' }}
                contentStyle={{ borderRadius: 'var(--radius-md)', border: 'none', boxShadow: 'var(--shadow-md)' }}
              />
              <Bar dataKey="sales" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index % 2 === 0 ? 'var(--color-primary)' : 'var(--color-primary-dark)'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.statCard}>
          <h3 style={{ marginBottom: 'var(--space-6)' }}>Category Distribution</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {['Clothing', 'Footwear', 'Accessories', 'Jewelry'].map(cat => (
              <div key={cat}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: 'var(--space-1)' }}>
                  <span>{cat}</span>
                  <span style={{ fontWeight: 600 }}>{Math.floor(Math.random() * 40 + 10)}%</span>
                </div>
                <div style={{ height: '6px', background: 'var(--color-surface-alt)', borderRadius: 'var(--radius-full)' }}>
                  <div style={{ width: `${Math.floor(Math.random() * 40 + 10)}%`, height: '100%', background: 'var(--color-primary)', borderRadius: 'var(--radius-full)' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <h3 style={{ marginBottom: 'var(--space-6)' }}>Recent Orders</h3>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map(order => (
              <tr key={order._id}>
                <td style={{ fontWeight: 700 }}>#{order._id.slice(-6).toUpperCase()}</td>
                <td>{order.user?.name || 'Guest'}</td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td>{formatCurrency(order.totalAmount)}</td>
                <td>
                  <span style={{ 
                    padding: '4px 10px', 
                    borderRadius: 'var(--radius-full)', 
                    fontSize: '11px', 
                    fontWeight: 700,
                    background: 'var(--color-primary-light)',
                    color: 'var(--color-primary-dark)'
                  }}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
