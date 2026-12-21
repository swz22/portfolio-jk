'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // On phones the button would sit on top of whatever is being read, so there it only shows
    // while scrolling up (when you'd want it) and hides again while scrolling down.
    const phone = window.matchMedia('(max-width: 767px)');
    let lastY = window.scrollY;

    const toggleVisibility = () => {
      const y = window.scrollY;
      if (y <= 300) setIsVisible(false);
      else if (!phone.matches) setIsVisible(true);
      else if (y < lastY - 4) setIsVisible(true);
      else if (y > lastY + 4) setIsVisible(false);
      lastY = y;
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className={cn(
            'fixed bottom-20 right-4 z-[45] rounded-full p-2.5 shadow-lg transition-all md:p-3',
            'bg-primary text-primary-foreground',
            'hover:scale-110 hover:bg-primary/90 hover:shadow-xl',
            'focus:outline-none focus:ring-2 focus:ring-primary/20'
          )}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title="Scroll to top"
          aria-label="Scroll to top"
        >
          <svg
            className="h-4 w-4 md:h-5 md:w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
