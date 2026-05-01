import React, { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useAuthStore from '../store/authSlice';
import { sellerService } from '../services/sellerService';

const SellerRoute = ({ children }) => {
  const { user, token } = useAuthStore();
  const [isVerifying, setIsVerifying] = useState(!user?.isSeller);

  useEffect(() => {
    const checkSeller = async () => {
      if (!token) return;
      if (user?.isSeller) {
        setIsVerifying(false);
        return;
      }

      try {
        const res = await sellerService.getMe();
        if (res.data.status === 'approved') {
          // Update global state via fetchMe to sync isSeller status
          useAuthStore.getState().fetchMe();
        }
        setIsVerifying(false);
      } catch (err) {
        setIsVerifying(false);
      }
    };
    checkSeller();
  }, [token, user?.isSeller]);

  if (!token) return <Navigate to="/login" />;

  // Instant access if already marked as seller in global state
  if (user?.isSeller) {
    return children ? children : <Outlet />;
  }

  // Only show loading if we really don't know yet (e.g. first time after approval)
  if (isVerifying) return null; // Returning null is better than a text glitch

  return <Navigate to="/become-seller" />;
};

export default SellerRoute;
