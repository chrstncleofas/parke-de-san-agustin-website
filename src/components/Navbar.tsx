import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/images/New-Logo-PDSA.png';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // On non-home pages, always use "scrolled" (dark) styling since there's no dark hero
  const useDarkNav = isScrolled || !isHomePage;

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Site Map', path: '/site-map' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleHomeClick = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        useDarkNav
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-park-brown/5'
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 sm:h-20 md:h-24">
          {/* Logo + Brand Name */}
          <Link
            to="/"
            onClick={handleHomeClick}
            className="flex items-center space-x-3 group"
          >
            <img
              src={logo}
              alt="Parke de San Agustin Memorial Park"
              className={`h-10 sm:h-12 md:h-14 lg:h-16 w-auto object-contain transition-all duration-500 ${
                useDarkNav ? '' : 'brightness-0 invert'
              }`}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={item.path === '/' ? handleHomeClick : undefined}
                className={`relative px-4 py-2 font-body text-sm rounded-lg transition-all duration-300 ${
                  isActive(item.path)
                    ? useDarkNav
                      ? 'text-park-brown-dark font-bold bg-park-beige'
                      : 'text-white font-bold'
                    : useDarkNav
                      ? 'text-park-warm-gray font-medium hover:text-park-brown-dark hover:bg-park-beige/50'
                      : 'text-white/70 font-medium hover:text-white'
                }`}
              >
                {item.name}
                {isActive(item.path) && (
                  <motion.div
                    layoutId="activeTab"
                    className={`absolute -bottom-1 left-0 right-0 mx-auto w-6 h-0.5 rounded-full ${
                      useDarkNav ? 'bg-park-gold' : 'bg-park-tan'
                    }`}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            ))}
            <Link
              to="/contact"
              className={`ml-3 px-5 py-2 font-body text-sm font-bold rounded-lg transition-all duration-300 ${
                useDarkNav
                  ? 'bg-park-brown text-white hover:bg-park-brown-dark'
                  : 'bg-park-gold/90 text-park-brown-dark hover:bg-park-gold'
              }`}
            >
              Inquire Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors duration-300 ${
              useDarkNav ? 'text-park-brown-dark hover:bg-park-beige' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-white/95 backdrop-blur-md border-t border-park-tan/20 shadow-lg overflow-hidden"
          >
            <div className="container-custom py-4 space-y-1">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={item.path}
                    onClick={item.path === '/' ? handleHomeClick : undefined}
                    className={`block px-4 py-3 rounded-lg font-body text-sm font-medium transition-all duration-200 ${
                      isActive(item.path)
                        ? 'text-park-brown-dark bg-park-beige'
                        : 'text-park-warm-gray hover:text-park-brown-dark hover:bg-park-beige/50'
                    }`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navItems.length * 0.05 }}
                className="pt-2"
              >
                <Link
                  to="/contact"
                  className="block px-4 py-3 bg-park-brown text-white text-center rounded-lg font-body text-sm font-bold hover:bg-park-brown-dark transition-colors"
                >
                  Inquire Now
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
