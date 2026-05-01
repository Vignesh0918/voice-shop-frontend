import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { sellerService } from '../../services/sellerService';
import styles from './SellerAddProduct.module.css';

const SellerAddProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [imageFiles, setImageFiles] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const isEdit = !!id;

  useEffect(() => {
    if (isEdit) {
      const fetchProduct = async () => {
        setLoading(true);
        try {
          // Use public service to get details
          const res = await sellerService.getProducts(); // Or a specific getProductById if exists
          const product = res.data.find(p => p._id === id);
          if (product) {
            setFormData({
              name: product.name,
              description: product.description,
              price: product.price,
              originalPrice: product.originalPrice || '',
              category: product.category,
              stock: product.stock,
              badge: product.badge || '',
              sizes: product.sizes || [],
              colors: product.colors || []
            });
            setImages(product.images);
          }
        } catch (err) {
          toast.error('Failed to load product data');
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id, isEdit]);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    category: 'Clothing',
    stock: '',
    badge: '',
    sizes: [],
    colors: []
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (images.length + files.length > 3) {
      toast.error('Maximum 3 images allowed');
      return;
    }

    const newImages = files.map(file => URL.createObjectURL(file));
    setImages([...images, ...newImages]);
    setImageFiles([...imageFiles, ...files]);
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
    setImageFiles(imageFiles.filter((_, i) => i !== index));
  };

  const addTag = (type) => {
    if (!tagInput.trim()) return;
    if (formData[type].includes(tagInput.trim())) return;
    
    setFormData({
      ...formData,
      [type]: [...formData[type], tagInput.trim()]
    });
    setTagInput('');
  };

  const removeTag = (type, tag) => {
    setFormData({
      ...formData,
      [type]: formData[type].filter(t => t !== tag)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (images.length === 0) {
      toast.error('Please upload at least one image');
      return;
    }

    setLoading(true);
    try {
      // In a real app, you'd use FormData for images
      // For this demo, we'll simulate the upload by sending base URLs
      const productData = {
        ...formData,
        images: images, // Simplified for demo
        sizes: JSON.stringify(formData.sizes),
        colors: JSON.stringify(formData.colors)
      };

      if (isEdit) {
        await sellerService.updateProduct(id, productData);
        toast.success('Product updated successfully!');
      } else {
        await sellerService.addProduct(productData);
        toast.success('Product added successfully! Waiting for admin approval.');
      }
      navigate('/seller/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>{isEdit ? 'Edit Product' : 'Add New Product'}</h1>
        <p>{isEdit ? 'Update your product details below.' : 'Fill in the details to list your product on the marketplace.'}</p>
      </header>

      <form onSubmit={handleSubmit} className={styles.formGrid}>
        <div className={styles.mainForm}>
          <div className={styles.formSection}>
            <h3>Product Media</h3>
            <div 
              className={styles.uploadZone}
              onClick={() => fileInputRef.current.click()}
            >
              <span className={styles.uploadIcon}>📸</span>
              <p>Click or Drag images here to upload (Max 3)</p>
              <input 
                type="file" multiple accept="image/*" 
                ref={fileInputRef} hidden onChange={handleImageUpload} 
              />
            </div>
            
            <div className={styles.previews}>
              {images.map((url, index) => (
                <div key={index} className={styles.previewCard}>
                  <img src={url} alt="Preview" />
                  <button type="button" className={styles.removeBtn} onClick={() => removeImage(index)}>✕</button>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.formSection}>
            <h3>Basic Information</h3>
            <div className={styles.formGroup}>
              <label>Product Name</label>
              <input 
                type="text" name="name" value={formData.name} 
                onChange={handleChange} className={styles.input} required
                placeholder="e.g. Classic White Cotton T-Shirt"
              />
            </div>
            <div className={styles.formGroup}>
              <label>Description</label>
              <textarea 
                name="description" value={formData.description} 
                onChange={handleChange} className={`${styles.input} ${styles.textarea}`}
                required placeholder="Describe your product in detail..."
              />
            </div>
            <div className={styles.row}>
              <div className={styles.formGroup}>
                <label>Category</label>
                <select name="category" value={formData.category} onChange={handleChange} className={styles.input}>
                  <option value="Clothing">Clothing</option>
                  <option value="Footwear">Footwear</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Jewelry">Jewelry</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Stock Quantity</label>
                <input 
                  type="number" name="stock" value={formData.stock} 
                  onChange={handleChange} className={styles.input} required
                />
              </div>
            </div>
          </div>

          <div className={styles.formSection}>
            <h3>Pricing & Inventory</h3>
            <div className={styles.row}>
              <div className={styles.formGroup}>
                <label>Selling Price (₹)</label>
                <input 
                  type="number" name="price" value={formData.price} 
                  onChange={handleChange} className={styles.input} required
                />
              </div>
              <div className={styles.formGroup}>
                <label>Original Price (₹)</label>
                <input 
                  type="number" name="originalPrice" value={formData.originalPrice} 
                  onChange={handleChange} className={styles.input}
                />
              </div>
            </div>
            <div className={styles.formGroup}>
              <label>Badge (Optional)</label>
              <select name="badge" value={formData.badge} onChange={handleChange} className={styles.input}>
                <option value="">None</option>
                <option value="New">New Arrival</option>
                <option value="Sale">On Sale</option>
                <option value="Hot">Trending / Hot</option>
                <option value="Limited">Limited Edition</option>
              </select>
            </div>
          </div>

          <div className={styles.formSection}>
            <h3>Variants (Optional)</h3>
            <div className={styles.formGroup}>
              <label>Available Sizes</label>
              <div className={styles.tagInput}>
                {formData.sizes.map(size => (
                  <span key={size} className={styles.tag}>
                    {size} <button onClick={() => removeTag('sizes', size)}>✕</button>
                  </span>
                ))}
                <input 
                  type="text" placeholder="Add size (S, M, L) and press Enter" 
                  value={tagInput} onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag('sizes'))}
                  className={styles.input}
                  style={{ border: 'none', width: 'auto', padding: '0.25rem' }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className={styles.previewPanel}>
          <p className={styles.previewTitle}>Live Preview</p>
          <div className="product-card-container">
            {/* Minimal Preview Card */}
            <div style={{
              background: 'var(--color-surface)',
              borderRadius: '1.5rem',
              overflow: 'hidden',
              border: '1px solid var(--color-border)',
              boxShadow: 'var(--shadow-lg)'
            }}>
              <div style={{ aspectRatio: '4/5', background: '#eee', position: 'relative' }}>
                {images[0] && <img src={images[0]} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" />}
                {formData.badge && (
                  <span style={{
                    position: 'absolute', top: '1rem', left: '1rem',
                    background: 'var(--color-primary)', color: 'white',
                    padding: '0.25rem 0.75rem', borderRadius: '0.5rem', fontSize: '0.75rem', fontWeight: 700
                  }}>
                    {formData.badge}
                  </span>
                )}
              </div>
              <div style={{ padding: '1.5rem' }}>
                <p style={{ color: 'var(--color-text-faint)', fontSize: '0.8rem' }}>{formData.category}</p>
                <h4 style={{ margin: '0.5rem 0' }}>{formData.name || 'Product Title'}</h4>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <span style={{ fontWeight: 800, fontSize: '1.25rem' }}>₹{formData.price || '0'}</span>
                  {formData.originalPrice && (
                    <span style={{ textDecoration: 'line-through', color: 'var(--color-text-faint)' }}>₹{formData.originalPrice}</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            className="btn-primary" 
            style={{ width: '100%', marginTop: '2rem', padding: '1.25rem' }}
            disabled={loading}
          >
            {loading ? 'Processing...' : (isEdit ? 'Update Product' : 'Submit Product for Approval')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SellerAddProduct;
