import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '@/assets/logo.jpeg';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Training', path: '/training' },
    { name: 'Team', path: '/team' },
    { name: 'Expansion', path: '/expansion' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-xl py-4 shadow-[0_22px_80px_rgba(0,0,0,0.32)] border-b border-primary/10'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Girar EV Garage Logo" className="h-10 w-auto object-contain" />
            <div className="flex flex-col">
              <span className="font-bold text-xl uppercase tracking-[0.18em] text-foreground">
                Girar EV
              </span>
              <span className="text-xs tracking-[0.24em] text-muted-foreground">
                Powering Clean Transportation
              </span>
            </div>
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-full px-6 py-3 bg-gradient-to-r from-primary via-[#ff4b4b] to-[#e02d2d] text-primary-foreground font-semibold shadow-[0_18px_50px_rgba(255,45,45,0.22)] transition-all hover:scale-[1.01]"
          >
            Book Service
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto rounded-full bg-background/80 px-2 py-3 shadow-sm sm:px-3">
          <div className="flex items-center gap-4 whitespace-nowrap">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative inline-flex shrink-0 items-center px-3 py-2 text-sm font-medium transition-colors ${
                  location.pathname === link.path ? 'text-primary' : 'text-foreground hover:text-primary'
                }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all ${
                    location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
