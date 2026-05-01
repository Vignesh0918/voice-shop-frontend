import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Share2, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { productService } from '../services/productService';
import { useCart } from '../hooks/useCart';
import { useToast } from '../hooks/useToast';
import { wishlistService } from '../services/wishlistService';
import { formatCurrency } from '../utils/formatCurrency';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import ProductCarousel from '../components/product/ProductCarousel';
import styles from './ProductDetail.module.css';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [activeTab, setActiveTab] = useState('description');
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await productService.getProductById(id);
        setProduct(res.data);
        if (res.data.category) {
          const relatedRes = await productService.getProducts({
            category: res.data.category,
            limit: 4
          });
          setRelatedProducts(relatedRes.data.products.filter(p => p._id !== id));
        }

        // Check if in wishlist (only if user might be logged in)
        try {
          const wishlistRes = await wishlistService.getWishlist();
          if (wishlistRes.success) {
            const isInWishlist = wishlistRes.data.products.some(p => p._id === id);
            setIsWishlisted(isInWishlist);
          }
        } catch (wishlistErr) {
          // Ignore wishlist errors (e.g. 401 Unauthorized)
          console.log("Wishlist not available");
        }
      } catch (err) {
        console.error(err);
        toast.error("Product not found");
        navigate('/products');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <Spinner fullPage text="Loading product details..." />;
  if (!product) return null;

  const handleAddToCart = () => {
    if (product.sizes.length > 0 && !selectedSize) {
      toast.error("Please select a size");
      return;
    }
    addToCart(product._id, 1, selectedSize, selectedColor);
    toast.success("Added to cart!");
  };

  const handleBuyNow = () => {
    if (product.sizes.length > 0 && !selectedSize) {
      toast.error("Please select a size");
      return;
    }
    addToCart(product._id, 1, selectedSize, selectedColor);
    navigate('/checkout');
  };

  const handleWishlist = async () => {
    try {
      await wishlistService.toggleWishlist(product._id);
      setIsWishlisted(!isWishlisted);
      toast.success(isWishlisted ? "Removed from wishlist" : "Added to wishlist");
    } catch (err) {
      toast.error("Failed to update wishlist");
    }
  };

  return (
    <div className={styles.detailPage}>
      <div className={styles.container}>
        {/* Gallery */}
        <div className={styles.gallery}>
          <div className={styles.mainImageWrapper}>
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className={styles.mainImage}
            />
          </div>
          <div className={styles.thumbnails}>
            {product.images.map((img, i) => (
              <div
                key={i}
                className={`${styles.thumbnail} ${activeImage === i ? styles.thumbnailActive : ''}`}
                onClick={() => setActiveImage(i)}
              >
                <img src={img} alt={`${product.name} ${i}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className={styles.info}>
          <span className={styles.category}>{product.category}</span>
          <h1 className={styles.name}>{product.name}</h1>

          <div className={styles.rating}>
            <div style={{ display: 'flex' }}>
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  fill={i < Math.floor(product.rating) ? "currentColor" : "none"}
                />
              ))}
            </div>
            <span>{product.rating} / 5.0</span>
            <span style={{ color: 'var(--color-text-faint)', fontWeight: 400 }}>
              ({product.numReviews} Reviews)
            </span>
          </div>

          <div className={styles.priceRow}>
            <span className={styles.price}>{formatCurrency(product.price)}</span>
            {product.originalPrice && (
              <span className={styles.originalPrice}>{formatCurrency(product.originalPrice)}</span>
            )}
          </div>

          <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8 }}>
            {product.description.split('.')[0]}.
          </p>

          {/* Size Selector */}
          {product.sizes.length > 0 && (
            <div className={styles.selectionGroup}>
              <div className={styles.selectionLabel}>
                <span>Select Size</span>
                <span style={{ color: 'var(--color-primary)', cursor: 'pointer', fontSize: '12px' }}>Size Guide</span>
              </div>
              <div className={styles.options}>
                {product.sizes.map(size => (
                  <div
                    key={size}
                    className={`${styles.option} ${selectedSize === size ? styles.optionActive : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className={styles.actions}>
            <Button size="lg" onClick={handleAddToCart} variant="secondary">
              <ShoppingCart size={20} />
              Add to Cart
            </Button>
            <Button size="lg" onClick={handleBuyNow}>
              Buy Now
            </Button>
            <Button 
              variant={isWishlisted ? "primary" : "secondary"} 
              size="lg" 
              iconOnly 
              onClick={handleWishlist}
            >
              <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
            </Button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginTop: 'var(--space-4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: '13px' }}>
              <Truck size={16} /> <span>Fast Delivery</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: '13px' }}>
              <ShieldCheck size={16} /> <span>Secure Transaction</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        <div className={styles.tabList}>
          <div
            className={`${styles.tab} ${activeTab === 'description' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('description')}
          >
            Description
          </div>
          <div
            className={`${styles.tab} ${activeTab === 'specs' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('specs')}
          >
            Specifications
          </div>
          <div
            className={`${styles.tab} ${activeTab === 'reviews' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            Reviews
          </div>
        </div>

        <div style={{ padding: 'var(--space-4) 0', lineHeight: 1.8, color: 'var(--color-text-muted)' }}>
          {activeTab === 'description' && (
            <div className="animate-fadeIn">
              <p>{product.description}</p>
            </div>
          )}
          {activeTab === 'specs' && (
            <div className="animate-fadeIn">
              <ul style={{ paddingLeft: 'var(--space-6)' }}>
                <li>Material: Premium Sustainable Blend</li>
                <li>Fit: Modern Tailored</li>
                <li>Care: Dry clean only</li>
                <li>Origin: Imported from Italy</li>
              </ul>
            </div>
          )}
          {activeTab === 'reviews' && (
            <div className="animate-fadeIn">
              <p>Overall Rating: {product.rating} / 5</p>
              <p>Based on {product.numReviews} customer reviews.</p>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <section style={{ marginTop: 'var(--space-16)' }}>
        <ProductCarousel products={relatedProducts} title="You May Also Like" />
      </section>
    </div>
  );
}
