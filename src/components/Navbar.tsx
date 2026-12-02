import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Layers } from 'lucide-react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/gallery', label: 'Gallery' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-white/95 backdrop-blur shadow-soft'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
              scrolled || open ? 'bg-brand-600 text-white' : 'bg-white/15 text-white backdrop-blur'
            }`}
          >
            <Layers size={20} />
          </span>
          <span
            className={`text-lg font-bold tracking-tight transition-colors ${
              scrolled || open ? 'text-brand-900' : 'text-white'
            }`}
          >
            Clouds Decorators
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-sm font-semibold transition-colors ${
                scrolled
                  ? location.pathname === l.to
                    ? 'text-brand-600'
                    : 'text-brand-900 hover:text-brand-600'
                  : location.pathname === l.to
                    ? 'text-white underline underline-offset-8'
                    : 'text-white/85 hover:text-white'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="tel:+919841404518"
            className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              scrolled
                ? 'bg-brand-600 text-white hover:bg-brand-700'
                : 'bg-white text-brand-700 hover:bg-brand-50'
            }`}
          >
            <Phone size={15} />
            Call Now
          </a>
        </div>

        <button
          className={`md:hidden rounded-lg p-2 transition-colors ${
            scrolled || open ? 'text-brand-900' : 'text-white'
          }`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-brand-100 bg-white px-5 pb-5 pt-2 md:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`block rounded-lg px-3 py-3 text-base font-semibold ${
                location.pathname === l.to
                  ? 'bg-brand-50 text-brand-600'
                  : 'text-brand-900 hover:bg-brand-50'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="tel:+919841404518"
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white"
          >
            <Phone size={15} />
            Call Now
          </a>
        </div>
      )}
    </header>
  );
}
