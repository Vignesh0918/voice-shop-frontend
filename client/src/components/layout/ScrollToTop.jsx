import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' // 'instant' fixes the jumping glitch better than 'smooth' during navigation
    });
  }, [pathname]);

  return null;
};

export default ScrollToTop;
