import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';

export default function InfoPage() {
  const location = useLocation();
  
  const pageContent = {
    '/about': { 
      title: 'About Us', 
      subtitle: 'The Future of Fashion Commerce',
      content: 'We are VoiceShop, pioneering the future of voice-assisted e-commerce. Our mission is to make premium fashion accessible through conversational AI. We believe that shopping should be as simple as having a conversation.' 
    },
    '/contact': { 
      title: 'Contact Us', 
      subtitle: "We'd love to hear from you",
      content: "Get in touch with our team. Whether you have a question about an order, want to partner with us, or just want to say hi, we're here for you.\n\nEmail: support@voiceshop.com\nPhone: 1-800-VOICE-SHOP"
    },
    '/careers': { 
      title: 'Careers', 
      subtitle: 'Join Our Mission',
      content: "Join our team of innovators. We are always looking for passionate engineers, designers, and fashion enthusiasts who want to shape the future of retail.\n\nCurrently open positions: Frontend Engineer, AI Researcher, Product Designer."
    },
    '/blog': { 
      title: 'Blog', 
      subtitle: 'Insights & Trends',
      content: "Read the latest trends in fashion and technology. From deep dives into AI models to seasonal fashion lookbooks.\n\nComing soon."
    },
    '/privacy': { 
      title: 'Privacy Policy', 
      subtitle: 'Your Data is Secure',
      content: 'Your privacy is important to us. We securely encrypt all voice data and personal information. We do not sell your personal data to third parties.' 
    },
    '/terms': { 
      title: 'Terms of Service', 
      subtitle: 'How We Operate',
      content: 'By using VoiceShop, you agree to our terms of service regarding purchases, returns, and AI interactions. Please use our services responsibly.' 
    },
  };

  const { title, subtitle, content } = pageContent[location.pathname] || { 
    title: 'Page Not Found', 
    subtitle: '404',
    content: 'The page you are looking for does not exist.' 
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div style={{ minHeight: '60vh', padding: 'var(--space-12) var(--space-4)', maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: 'center' }}
      >
        <span style={{ color: 'var(--color-primary)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.875rem' }}>{subtitle}</span>
        <h1 style={{ fontSize: '3rem', marginBottom: 'var(--space-6)', marginTop: 'var(--space-2)' }}>{title}</h1>
        
        <div style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--color-text-muted)', whiteSpace: 'pre-wrap', textAlign: 'left', background: 'var(--color-bg-alt)', padding: 'var(--space-8)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
          {content}
        </div>
        
        <div style={{ marginTop: 'var(--space-8)' }}>
          <Link to="/">
            <Button variant="primary">Return Home</Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
