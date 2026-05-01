import { useState, useEffect, useCallback, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';
import ProductGrid from '../components/product/ProductGrid';
import ProductFilter from '../components/product/ProductFilter';
import { useProducts } from '../hooks/useProducts';
import styles from './Products.module.css';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, loading, pagination, fetchProducts } = useProducts();
  
  const [selectedCategories, setSelectedCategories] = useState(
    searchParams.get('category')?.split(',') || []
  );
  const [priceRange, setPriceRange] = useState({
    min: searchParams.get('minPrice') || '',
    max: searchParams.get('maxPrice') || '',
  });
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [rating, setRating] = useState(searchParams.get('rating') || '');
  const [page, setPage] = useState(parseInt(searchParams.get('page')) || 1);

  // Extract search term as a stable value (not an inline .get() call)
  const searchTerm = searchParams.get('search') || '';

  // Build params object from current filter state
  const buildParams = useCallback(() => {
    const params = {};
    if (selectedCategories.length > 0) params.category = selectedCategories.join(',');
    if (priceRange.min) params.minPrice = priceRange.min;
    if (priceRange.max) params.maxPrice = priceRange.max;
    if (sort) params.sort = sort;
    if (rating) params.rating = rating;
    if (page > 1) params.page = page;
    if (searchTerm) params.search = searchTerm;
    return params;
  }, [selectedCategories, priceRange, sort, rating, page, searchTerm]);

  // Fetch data and update URL when filters change.
  // We use a ref to avoid a feedback loop: setSearchParams would mutate the
  // searchParams object, which would re-trigger this effect.
  const isUpdatingUrl = useRef(false);
  const prevSearchTerm = useRef(searchTerm);

  useEffect(() => {
    // Reset page to 1 if search term changed from external source (like Navbar)
    if (prevSearchTerm.current !== searchTerm) {
      setPage(1);
      prevSearchTerm.current = searchTerm;
      return; // The next render will pick up page=1
    }

    if (isUpdatingUrl.current) {
      isUpdatingUrl.current = false;
      return;
    }
    const params = buildParams();
    isUpdatingUrl.current = true;
    setSearchParams(params, { replace: true });
    fetchProducts(params);
  }, [buildParams, fetchProducts, setSearchParams, searchTerm]);

  const handleCategoryChange = (cat) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
    setPage(1);
  };

  const handlePriceChange = (type, val) => {
    setPriceRange(prev => ({ ...prev, [type]: val }));
    setPage(1);
  };

  const handleSortChange = (e) => {
    setSort(e.target.value);
    setPage(1);
  };

  const handleRatingChange = (val) => {
    setRating(prev => (prev === val ? '' : val));
    setPage(1);
  };

  return (
    <div className={styles.productsPage}>
      <aside className={styles.sidebar}>
        <ProductFilter 
          selectedCategories={selectedCategories}
          onCategoryChange={handleCategoryChange}
          priceRange={priceRange}
          onPriceChange={handlePriceChange}
          selectedRating={rating}
          onRatingChange={handleRatingChange}
        />
      </aside>

      <main className={styles.main}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>
              {searchTerm 
                ? `Results for "${searchTerm}"` 
                : (searchParams.get('category') || 'All Products')}
            </h1>
            <p className={styles.subtitle}>Showing {products.length} of {pagination.total} results</p>
          </div>

          <div className={styles.controls}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <span style={{ fontSize: '14px', color: 'var(--color-text-faint)' }}>Sort by:</span>
              <select className={styles.sortSelect} value={sort} onChange={handleSortChange}>
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="top_rated">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        <ProductGrid products={products} loading={loading} />

        {pagination.totalPages > 1 && (
          <div className={styles.pagination}>
            <button 
              className={styles.pageBtn} 
              disabled={page === 1}
              onClick={() => setPage(prev => prev - 1)}
            >
              <ChevronLeft size={20} />
            </button>
            
            {[...Array(pagination.totalPages)].map((_, i) => (
              <button 
                key={i + 1}
                className={`${styles.pageBtn} ${page === i + 1 ? styles.pageBtnActive : ''}`}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button 
              className={styles.pageBtn} 
              disabled={page === pagination.totalPages}
              onClick={() => setPage(prev => prev + 1)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
