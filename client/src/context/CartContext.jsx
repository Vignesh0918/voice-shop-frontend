import { createContext, useContext, useEffect } from 'react';
import useCartStore from '../store/cartSlice';
import useAuthStore from '../store/authSlice';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { token } = useAuthStore();
  const { fetchCart, items } = useCartStore();

  useEffect(() => {
    if (token) {
      fetchCart();
    }
  }, [token, fetchCart]);

  return (
    <CartContext.Provider value={{ items }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCartContext must be used within a CartProvider');
  }
  return context;
}

export default CartContext;
