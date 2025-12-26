import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'ACCUEIL', path: '/' },
  { name: 'MES PROJETS', path: '/projets' },
  { name: 'À PROPOS DE MOI', path: '/a-propos' },
  { name: 'MES EXPÉRIENCES', path: '/experiences' },
  
  { name: 'ADMIN', path: '/admin/login' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const [isAndroid, setIsAndroid] = useState(false);

  useEffect(() => {
    try {
      const check = () => {
        const uaAndroid = /Android/i.test(navigator.userAgent);
        const isNarrow = window.matchMedia('(max-width: 767px)').matches;
        setIsAndroid(uaAndroid && isNarrow);
      };
      check();
      window.addEventListener('resize', check);
      return () => window.removeEventListener('resize', check);
    } catch (err) {
      setIsAndroid(false);
    }
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/60 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white shadow-lg hover:scale-105 transition-transform">
                <span className="text-sm font-semibold">OC</span>
              </div>
              <div className="hidden sm:block leading-tight">
                <div className="text-sm font-bold text-primary">OUSMANE CISSE</div>
                <div className="text-xs text-red-700 text-concrete">Ingénieur Génie Rural</div>
              </div>
            </div>
          </div>

          {/* Liens desktop (hidden on Android to prefer hamburger) */}
          <nav className={`${isAndroid ? 'hidden' : 'hidden md:flex md:space-x-6 lg:space-x-8'}`}>
            {navLinks.map((l) => {
              const active = location.pathname === l.path;
              return (
                <Link
                  key={l.path}
                  to={l.path}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                      active
                        ? 'text-accent after:block after:h-[2px] after:bg-accent after:scale-x-100 after:transition-transform after:duration-300'
                        : 'text-primary/80 hover:text-accent'
                    }`}
                >
                  {l.name}
                </Link>
              );
            })}
          </nav>

          {/* Bouton CTA + menu mobile */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className={`${isAndroid ? 'hidden' : 'hidden md:inline-block'} btn-accent`}
            >
              Me contacter
            </Link>

            <button
              onClick={() => setOpen((s) => !s)}
              className={`inline-flex items-center justify-center p-2 rounded-md text-primary hover:bg-gray-100 ${isAndroid ? '' : 'md:hidden'}`}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        className={`${isAndroid ? '' : 'md:hidden'} absolute left-0 right-0 top-full z-50 transition-transform duration-200 ease-in-out transform ${
          open ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-2 pt-2 pb-4 space-y-1 card-glass">
          {navLinks.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              onClick={() => setOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                location.pathname === l.path
                  ? 'bg-accent text-white'
                  : 'text-primary/90 hover:bg-accent/5 hover:text-accent'
              }`}
            >
              {l.name}
            </Link>
          ))}

          <div className="px-3">
            <Link
              to="/contact"
              className="block text-center w-full px-4 py-2 rounded-full bg-accent text-white font-medium hover:shadow-lg hover:scale-105 transition"
            >
              Me contacter
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
