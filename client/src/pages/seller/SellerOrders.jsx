import React, { useState, useEffect } from 'react';
import { sellerService } from '../../services/sellerService';
import { toast } from 'react-hot-toast';
import styles from './SellerOrders.module.css';

const SellerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await sellerService.getOrders();
      setOrders(res.data);
    } catch (err) {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handleShipOrder = async (id) => {
    const tracking = window.prompt('Enter tracking number/courier name:');
    if (!tracking) return;

    try {
      await sellerService.shipOrder(id, { trackingNumber: tracking });
      toast.success('Order marked as shipped!');
      fetchOrders(); // Refresh
    } catch (err) {
      toast.error('Failed to update order');
    }
  };

  const filteredOrders = filter === 'All' 
    ? orders 
    : orders.filter(o => {
        if (filter === 'Pending') return o.status === 'Processing';
        if (filter === 'Shipped') return o.status === 'Shipped';
        if (filter === 'Delivered') return o.status === 'Delivered';
        return true;
      });

  if (loading) return <div className={styles.container}>Loading orders...</div>;

  return (
    <div className={styles.container}>
      <header>
        <h1>Customer Orders</h1>
        <p>Manage fulfillment for orders containing your products.</p>
      </header>

      <div className={styles.filterBar}>
        {['All', 'Pending', 'Shipped', 'Delivered'].map(f => (
          <button 
            key={f} 
            className={`${styles.filterBtn} ${filter === f ? styles.filterBtnActive : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className={styles.ordersList}>
        {filteredOrders.length > 0 ? filteredOrders.map(order => (
          <div key={order._id} className={styles.orderCard}>
            <div className={styles.orderHeader}>
              <div>
                <span className={styles.orderId}>Order #{order._id.slice(-8)}</span>
                <p className={styles.orderDate}>{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className={`status-badge ${order.status?.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>
            </div>

            <div className={styles.customerInfo}>
              <h4>Shipping Details</h4>
              <p><strong>Recipient:</strong> {order.user?.name}</p>
              <p><strong>City:</strong> {order.shippingAddress?.city}</p>
            </div>

            <div className={styles.items}>
              <h4>Your Items in this Order</h4>
              {order.items.map((item, idx) => (
                <div key={idx} className={styles.itemRow}>
                  <img src={item.image} alt="" className={styles.itemImg} />
                  <div className={styles.itemDetails}>
                    <p className={styles.itemName}>{item.name}</p>
                    <p className={styles.itemMeta}>Qty: {item.quantity} | Price: ₹{item.price}</p>
                  </div>
                  <div style={{ fontWeight: 700 }}>₹{item.quantity * item.price}</div>
                </div>
              ))}
            </div>

            <div className={styles.orderFooter}>
              <div>
                <p style={{ color: 'var(--color-text-faint)', fontSize: '0.9rem' }}>Earnings for this order</p>
                <span className={styles.totalPrice}>₹{order.items.reduce((acc, i) => acc + (i.price * i.quantity), 0)}</span>
              </div>
              {order.status === 'Processing' && (
                <button className={styles.shipBtn} onClick={() => handleShipOrder(order._id)}>
                  🚢 Mark as Shipped
                </button>
              )}
            </div>
          </div>
        )) : (
          <div style={{ textAlign: 'center', padding: '5rem' }}>
            <p>No orders found for this filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerOrders;
