import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';
import styles from './CartItem.module.css';

export default function CartItem({ item }) {
  const { updateItem, removeItem } = useCart();
  const { product, quantity, size, color, _id } = item;

  if (!product) return null;

  return (
    <div className={styles.item}>
      <img src={product.images?.[0]} alt={product.name} className={styles.image} />
      
      <div className={styles.info}>
        <div className={styles.header}>
          <h4 className={styles.name}>{product.name}</h4>
          <span className={styles.price}>{formatCurrency(product.price * quantity)}</span>
        </div>

        <div className={styles.meta}>
          {size && <span>Size: {size}</span>}
          {color && <span>Color: {color}</span>}
        </div>

        <div className={styles.controls}>
          <div className={styles.qty}>
            <button 
              className={styles.qtyBtn} 
              onClick={() => updateItem(product._id, quantity - 1)}
              disabled={quantity <= 1}
            >
              <Minus size={16} />
            </button>
            <span className={styles.qtyValue}>{quantity}</span>
            <button 
              className={styles.qtyBtn} 
              onClick={() => updateItem(product._id, quantity + 1)}
            >
              <Plus size={16} />
            </button>
          </div>

          <button className={styles.remove} onClick={() => removeItem(_id)}>
            <Trash2 size={16} />
            <span>Remove</span>
          </button>
        </div>
      </div>
    </div>
  );
}
