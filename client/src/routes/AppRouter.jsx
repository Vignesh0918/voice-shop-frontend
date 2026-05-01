import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Products from '../pages/Products';
import ProductDetail from '../pages/ProductDetail';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import OrderSuccess from '../pages/OrderSuccess';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Profile from '../pages/Profile';
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminProducts from '../pages/admin/AdminProducts';
import AdminOrders from '../pages/admin/AdminOrders';
import AdminSellers from '../pages/admin/AdminSellers';
import PrivateRoute from './PrivateRoute';
import AdminRoute from './AdminRoute';
import SellerRoute from './SellerRoute';
import InfoPage from '../pages/InfoPage';

// Seller Pages
import SellerRegister from '../pages/seller/SellerRegister';
import SellerDashboard from '../pages/seller/SellerDashboard';
import SellerAddProduct from '../pages/seller/SellerAddProduct';
import SellerMyProducts from '../pages/seller/SellerMyProducts';
import SellerOrders from '../pages/seller/SellerOrders';
import PublicSellersList from '../pages/PublicSellersList';
import PublicSellerProfile from '../pages/PublicSellerProfile';

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/cart"
        element={
          <PrivateRoute>
            <Cart />
          </PrivateRoute>
        }
      />
      <Route
        path="/checkout"
        element={
          <PrivateRoute>
            <Checkout />
          </PrivateRoute>
        }
      />
      <Route
        path="/order-success"
        element={
          <PrivateRoute>
            <OrderSuccess />
          </PrivateRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/products"
        element={
          <AdminRoute>
            <AdminProducts />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/orders"
        element={
          <AdminRoute>
            <AdminOrders />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/sellers"
        element={
          <AdminRoute>
            <AdminSellers />
          </AdminRoute>
        }
      />
      {/* Info Routes */}
      <Route path="/about" element={<InfoPage />} />
      <Route path="/contact" element={<InfoPage />} />
      <Route path="/careers" element={<InfoPage />} />
      <Route path="/blog" element={<InfoPage />} />
      <Route path="/privacy" element={<InfoPage />} />
      <Route path="/terms" element={<InfoPage />} />

      {/* Marketplace Routes */}
      <Route path="/sellers" element={<PublicSellersList />} />
      <Route path="/sellers/:id" element={<PublicSellerProfile />} />
      <Route 
        path="/become-seller" 
        element={
          <PrivateRoute>
            <SellerRegister />
          </PrivateRoute>
        } 
      />
      
      <Route path="/seller" element={<SellerRoute />}>
        <Route path="dashboard" element={<SellerDashboard />} />
        <Route path="products" element={<SellerMyProducts />} />
        <Route path="products/add" element={<SellerAddProduct />} />
        <Route path="products/edit/:id" element={<SellerAddProduct />} />
        <Route path="orders" element={<SellerOrders />} />
      </Route>
    </Routes>
  );
}
