import useAuthStore from '../store/authSlice';

export function useAuth() {
  const { user, token, loading, error, login, register, updateProfile, logout, clearError } = useAuthStore();

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated: !!token,
    isAdmin: user?.role === 'admin',
    login,
    register,
    updateProfile,
    logout,
    clearError,
  };
}

export default useAuth;
