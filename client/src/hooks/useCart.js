import { useMemo } from 'react';
import useCartStore from '../store/cartSlice';

export function useCart() {
  // Select individual slices to prevent unnecessary re-renders.
  // Components that only read `itemCount` (e.g. Navbar badge)
  // won't re-render when `loading` changes.
  const cart = useCartStore((s) => s.cart);
  const items = useCartStore((s) => s.items);
  const loading = useCartStore((s) => s.loading);
  const error = useCartStore((s) => s.error);
  const fetchCart = useCartStore((s) => s.fetchCart);
  const addToCart = useCartStore((s) => s.addToCart);
  const updateItem = useCartStore((s) => s.updateItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  // Derive computed values with memoization so they're stable across renders
  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );
  const total = useMemo(
    () =>
      items.reduce((sum, item) => {
        const price = item.product?.price || 0;
        return sum + price * item.quantity;
      }, 0),
    [items]
  );

  return {
    cart,
    items,
    loading,
    error,
    fetchCart,
    addToCart,
    updateItem,
    removeItem,
    itemCount,
    total,
    clearCart,
  };
}

export default useCart;

