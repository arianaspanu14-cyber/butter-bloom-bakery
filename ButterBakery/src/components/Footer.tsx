import { Croissant, Instagram, Facebook, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="footer" className="bg-bakery-dark text-cream-200">
      <div className="container-bakery px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-5">
              <Croissant className="w-7 h-7 text-rose-400" />
              <span className="heading-serif text-xl font-semibold text-white">
                Butter & Bloom
              </span>
            </a>
            <p className="text-cream-300/60 text-sm leading-relaxed mb-6">
              Coaptă cu suflet. Împărțită cu drag.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-cream-300/60 hover:bg-rose-500/20 hover:text-rose-300 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-cream-300/60 hover:bg-rose-500/20 hover:text-rose-300 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Explorează
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Deserturi', href: '#products' },
                { label: 'Ocazii', href: '#occasions' },
                { label: 'Galerie', href: '#gallery' },
                { label: 'Comandă', href: '#order' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream-300/60 text-sm hover:text-rose-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-cream-300/60 text-sm">
                <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
                Str. Magnolia 12
              </li>
              <li>
                <a
                  href="tel:+37360000000"
                  className="flex items-center gap-3 text-cream-300/60 text-sm hover:text-rose-300 transition-colors"
                >
                  <Phone className="w-4 h-4 text-rose-400 shrink-0" />
                  +373 600 00 000
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@butterandbloom.md"
                  className="flex items-center gap-3 text-cream-300/60 text-sm hover:text-rose-300 transition-colors"
                >
                  <Mail className="w-4 h-4 text-rose-400 shrink-0" />
                  hello@butterandbloom.md
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Program
            </h4>
            <div className="flex items-start gap-3 text-cream-300/60 text-sm">
              <Clock className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <p>Luni – Duminică</p>
                <p className="text-cream-200/80 font-medium">08:00 – 21:00</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-cream-300/40 text-xs">
            &copy; {new Date().getFullYear()} Butter & Bloom Bakery. Toate drepturile rezervate.
          </p>
          <p className="text-cream-300/40 text-xs">
            Realizat cu pasiune și unt de calitate
          </p>
        </div>
      </div>
    </footer>
  );
}
