'use client';

import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import NavIcons from './NavIcons';
import NavLinks from './NavLinks';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const previousOverflow = useRef<string | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleYScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleYScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleYScroll);
    };
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      previousOverflow.current ??= document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    } else if (previousOverflow.current !== null) {
      document.body.style.overflow = previousOverflow.current;
      previousOverflow.current = null;
    }

    return () => {
      if (previousOverflow.current !== null) {
        document.body.style.overflow = previousOverflow.current;
        previousOverflow.current = null;
      }
    };
  }, [isMobileMenuOpen]);

  // Handle Escape key and focus trap for mobile dialog
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-6 z-50 flex justify-center pointer-events-none px-4">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          className={`pointer-events-auto flex items-center justify-between rounded-full border border-white/10 bg-card-bg/75 px-6 py-3 transition-all duration-700 ease-cinema backdrop-blur-2xl ${
            isScrolled ? 'w-full md:w-max md:px-8 shadow-[0_4px_30px_rgba(221,36,118,0.15)] border-accent-sunset-end/20' : 'w-full md:w-max'
          } gap-8 lg:gap-16`}
        >
          <Logo />

          <div className="hidden md:block">
            <NavLinks />
          </div>

          <div className="hidden md:block">
            <NavIcons />
          </div>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu-dialog"
            className="flex h-11 w-11 min-h-11 min-w-11 items-center justify-center rounded-full bg-white/5 text-white/80 transition-all duration-300 hover:bg-white/10 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start md:hidden"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </motion.div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            ref={dialogRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-background/95 backdrop-blur-3xl"
          >
            <div className="flex flex-col items-center gap-12 mt-10">
              <NavLinks isMobile={true} onLinkClick={() => {
                setIsMobileMenuOpen(false);
                toggleBtnRef.current?.focus();
              }} />
              <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <NavIcons isMobile={true} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
