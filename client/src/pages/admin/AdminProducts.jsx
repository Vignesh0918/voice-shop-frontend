import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, Search, ExternalLink, CheckCircle, XCircle } from 'lucide-react';
import { productService } from '../../services/productService';
import { formatCurrency } from '../../utils/formatCurrency';
import { useToast } from '../../hooks/useToast';
import Button from '../../components/ui/Button';
import Spinner from '../../components/ui/Spinner';
import styles from './AdminDashboard.module.css'; // Reuse table styles

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await productService.getProducts({ limit: 100 });
      setProducts(res.data.products);
    } catch (err) {
      toast.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await productService.deleteProduct(id);
        toast.success("Product deleted");
        fetchProducts();
      } catch (err) {
        toast.error("Delete failed");
      }
    }
  };

  const handleApprove = async (id) => {
    try {
      await productService.approveProduct(id);
      toast.success("Product status updated");
      fetchProducts();
    } catch (err) {
      toast.error("Status update failed");
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.adminPage}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
        <div>
          <h1 className={styles.title}>Products Management</h1>
          <p style={{ color: 'var(--color-text-faint)' }}>Manage your inventory and product listings</p>
        </div>
        <Button onClick={() => toast.info("Create Product Modal would open here")}>
          <Plus size={20} /> Add Product
        </Button>
      </div>

      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 'var(--space-4)', 
        background: 'var(--color-surface)', 
        padding: 'var(--space-4) var(--space-6)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
        marginBottom: 'var(--space-6)'
      }}>
        <Search size={20} color="var(--color-text-faint)" />
        <input 
          type="text" 
          placeholder="Search products by name or category..." 
          style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none' }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? <Spinner text="Loading products..." /> : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => (
                <tr key={product._id}>
                  <td>
                    <img src={product.images[0]} style={{ width: '40px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                  </td>
                  <td style={{ fontWeight: 600 }}>{product.name}</td>
                  <td>{product.category}</td>
                  <td>{formatCurrency(product.price)}</td>
                  <td>
                    <span style={{ 
                      color: product.stock < 10 ? 'var(--color-error)' : 'inherit',
                      fontWeight: product.stock < 10 ? 700 : 400
                    }}>
                      {product.stock}
                    </span>
                  </td>
                  <td className={styles.actions}>
                    {!product.approvedByAdmin ? (
                      <button 
                        title="Approve Product"
                        style={{ background: 'none', border: 'none', color: '#10b981', cursor: 'pointer' }}
                        onClick={() => handleApprove(product._id)}
                      >
                        <CheckCircle size={18} />
                      </button>
                    ) : (
                      <button 
                        title="Unapprove Product"
                        style={{ background: 'none', border: 'none', color: '#f59e0b', cursor: 'pointer' }}
                        onClick={() => handleApprove(product._id)}
                      >
                        <XCircle size={18} />
                      </button>
                    )}
                    <button 
                      title="Edit Product"
                      style={{ background: 'none', border: 'none', color: 'var(--color-text-faint)', cursor: 'pointer' }}
                      onClick={() => navigate(`/seller/products/edit/${product._id}`)}
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      title="Delete Product"
                      style={{ background: 'none', border: 'none', color: 'var(--color-error)', cursor: 'pointer' }}
                      onClick={() => handleDelete(product._id)}
                    >
                      <Trash2 size={18} />
                    </button>
                    <a href={`/products/${product._id}`} target="_blank" rel="noreferrer" style={{ color: 'var(--color-primary)' }}>
                      <ExternalLink size={18} />
                    </a>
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
