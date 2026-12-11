import { useState, useEffect } from 'react';
import { FaArrowUp } from 'react-icons/fa6';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  const handleScrollTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="Scroll to top"
      className="fixed bottom-20 right-5 z-40 w-11 h-11 rounded-full bg-white text-forest border border-sage shadow-md hover:bg-forest hover:text-white flex items-center justify-center transition-colors cursor-pointer"
    >
      <FaArrowUp className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
