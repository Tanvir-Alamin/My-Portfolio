import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-scroll';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeSwitcher from './ThemeSwitcher';
import { useClickOutside } from '../hooks/useClickOutside';

const NAV_LINKS = [
  { name: 'Home', to: 'home' },
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills' },
  { name: 'Projects', to: 'projects' },
  { name: 'Journey', to: 'journey' },
  { name: 'Contact', to: 'contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef(null);

  useClickOutside(navRef, () => setMobileMenuOpen(false));

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'py-4' : 'py-6'
      }`}
      ref={navRef}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`glass px-6 py-3 rounded-full flex items-center justify-between transition-all duration-300 ${scrolled ? 'shadow-lg bg-surface/80 backdrop-blur-xl' : 'bg-surface/50 backdrop-blur-md'}`}>
          
          {/* Logo */}
          <Link
            to="home"
            smooth={true}
            duration={500}
            className="cursor-pointer text-xl font-bold font-heading tracking-tight"
          >
            Tanvir<span className="text-primary">.dev</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                smooth={true}
                duration={500}
                spy={true}
                activeClass="text-primary font-medium"
                className="cursor-pointer px-4 py-2 text-sm font-medium text-muted hover:text-foreground transition-colors rounded-full hover:bg-surface-hover"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Actions (Theme + Mobile Menu Toggle) */}
          <div className="flex items-center gap-2 md:gap-4">
            <ThemeSwitcher />
            
            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-4 right-4 mt-2 glass-card p-4 flex flex-col gap-2"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                smooth={true}
                duration={500}
                spy={true}
                activeClass="bg-primary/10 text-primary border-l-2 border-primary"
                className="cursor-pointer px-4 py-3 text-base font-medium rounded-lg transition-colors hover:bg-surface-hover text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
