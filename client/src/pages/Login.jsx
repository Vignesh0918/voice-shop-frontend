import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import Button from '../components/ui/Button';
import styles from './Auth.module.css';
import { GoogleLogin } from '@react-oauth/google';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const { login, googleLogin, loading, error, clearError } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) clearError();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(formData);
      toast.success("Welcome back to VoiceShop!");
      navigate('/');
    } catch (err) {
      // Error handled by store
    }
  };

  const handleGoogleSuccess = async (response) => {
    try {
      await googleLogin(response.credential);
      toast.success("Logged in with Google!");
      navigate('/');
    } catch (err) {
      toast.error("Google login failed");
    }
  };

  return (
    <div className={styles.authPage}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>Enter your credentials to access your account</p>
        </div>

        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.googleWrapper}>
          <GoogleLogin 
            onSuccess={handleGoogleSuccess}
            onError={() => toast.error("Google Login Failed")}
            useOneTap
            theme="filled_black"
            shape="pill"
            width="350"
          />
        </div>

        <div className={styles.divider}>
          <span>or sign in with email</span>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label className={styles.label}>Email Address</label>
            <input 
              type="email" 
              name="email" 
              required 
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className={styles.field}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label className={styles.label}>Password</label>
              <Link to="/forgot-password" className={styles.link} style={{ fontSize: '12px' }}>Forgot password?</Link>
            </div>
            <input 
              type="password" 
              name="password" 
              required 
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <Button type="submit" fullWidth size="lg" loading={loading}>
            Sign In
          </Button>
        </form>

        <div className={styles.footer}>
          Don't have an account? <Link to="/register" className={styles.link}>Sign up for free</Link>
        </div>
      </div>
    </div>
  );
}
