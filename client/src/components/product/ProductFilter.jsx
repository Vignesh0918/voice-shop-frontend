import { Check } from 'lucide-react';
import styles from './ProductFilter.module.css';

export default function ProductFilter({ 
  selectedCategories, 
  onCategoryChange, 
  priceRange, 
  onPriceChange,
  selectedRating,
  onRatingChange
}) {
  const categories = ['Clothing', 'Footwear', 'Accessories', 'Jewelry'];

  return (
    <div className={styles.filter}>
      <div className={styles.group}>
        <h4 className={styles.title}>Categories</h4>
        {categories.map((cat) => {
          const isChecked = selectedCategories.includes(cat);
          return (
            <div 
              key={cat} 
              className={`${styles.option} ${isChecked ? styles.checked : ''}`}
              onClick={() => onCategoryChange(cat)}
            >
              <div className={styles.checkbox}>
                {isChecked && <Check size={12} strokeWidth={3} />}
              </div>
              <span>{cat}</span>
            </div>
          );
        })}
      </div>

      <div className={styles.group}>
        <h4 className={styles.title}>Price Range</h4>
        <div className={styles.priceRange}>
          <div className={styles.inputs}>
            <input 
              type="number" 
              placeholder="Min" 
              className={styles.input}
              value={priceRange.min}
              onChange={(e) => onPriceChange('min', e.target.value)}
            />
            <span className={styles.divider}>-</span>
            <input 
              type="number" 
              placeholder="Max" 
              className={styles.input}
              value={priceRange.max}
              onChange={(e) => onPriceChange('max', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className={styles.group}>
        <h4 className={styles.title}>Customer Rating</h4>
        {[4, 3, 2, 1].map((rating) => {
          const isSelected = Number(selectedRating) === rating;
          return (
            <div 
              key={rating} 
              className={`${styles.option} ${isSelected ? styles.checked : ''}`}
              onClick={() => onRatingChange(rating.toString())}
            >
              <div className={styles.checkbox}>
                {isSelected && <Check size={12} strokeWidth={3} />}
              </div>
              <span>{rating} Stars & Up</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
