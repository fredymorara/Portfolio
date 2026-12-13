'use client';

import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import NavLinks from './NavLinks';
import NavIcons from './NavIcons';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NavBar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const previousOverflow = useRef<string | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Both the page links and the social links in the dropdown close it the same way.
  const closeMenu = () => {
    setIsMobileMenuOpen(false);
    toggleBtnRef.current?.focus();
  };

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
        const dialogFocusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        // The toggle doubles as the Close button while the menu is open, so it
        // must be part of the trap for keyboard users.
        const toggle = toggleBtnRef.current;
        const focusableElements = toggle ? [toggle, ...dialogFocusable] : dialogFocusable;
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
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/95 backdrop-blur-sm">
        <motion.div
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex h-[72px] w-full max-w-[1400px] items-center justify-between gap-6 px-6 md:px-12 lg:gap-8 xl:px-20"
        >
          <Logo />

          <div className="hidden lg:block">
            <NavLinks />
          </div>

          <div className="hidden items-center gap-7 lg:flex">
            <NavIcons />
          </div>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu-dialog"
            className="flex h-11 w-11 items-center justify-center text-white/70 transition-[color,transform] duration-200 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sunset-start lg:hidden"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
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
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 flex flex-col items-center overflow-y-auto bg-background"
          >
            <div className="my-auto flex flex-col items-center gap-10 px-6 py-8">
              <NavLinks isMobile={true} onLinkClick={closeMenu} />
              <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <NavIcons isMobile={true} onLinkClick={closeMenu} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
