import { useState, useEffect } from 'react';
import { Menu, X, Croissant } from 'lucide-react';

const navLinks = [
  { label: 'Deserturi', href: '#products' },
  { label: 'Ocazii', href: '#occasions' },
  { label: 'Galerie', href: '#gallery' },
  { label: 'Comandă', href: '#order' },
  { label: 'Contact', href: '#footer' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-cream-200/50'
          : 'bg-transparent'
      }`}
    >
      <div className="container-bakery flex items-center justify-between h-18 sm:h-20 px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2 group">
          <Croissant
            className={`w-7 h-7 transition-colors duration-300 ${
              scrolled ? 'text-rose-500' : 'text-rose-400'
            } group-hover:rotate-12 transition-transform`}
          />
          <span
            className={`heading-serif text-xl font-semibold tracking-tight transition-colors duration-300 ${
              scrolled ? 'text-bakery-dark' : 'text-white'
            }`}
          >
            Butter & Bloom
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-300 hover:text-rose-500 ${
                scrolled ? 'text-bakery-muted' : 'text-white/90'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href="#order" className="btn-primary !py-2.5 !px-6 text-sm">
            Comandă acum
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden p-2 rounded-lg transition-colors ${
            scrolled ? 'text-bakery-dark hover:bg-cream-100' : 'text-white hover:bg-white/10'
          }`}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-b border-cream-200 shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-bakery-dark font-medium rounded-lg hover:bg-cream-100 hover:text-rose-500 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 px-4">
              <a href="#order" onClick={() => setIsOpen(false)} className="btn-primary w-full text-sm">
                Comandă acum
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
