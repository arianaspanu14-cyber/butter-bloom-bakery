import { ArrowRight, Star, Heart, Cake, Coffee } from 'lucide-react';

const trustItems = [
  { icon: Star, text: '4.9/5 rating mediu' },
  { icon: Heart, text: 'Peste 2.500 de clienți fericiți' },
  { icon: Cake, text: '4.000+ torturi livrate' },
  { icon: Coffee, text: 'Cafea de specialitate & deserturi artizanale' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/2245293/pexels-photo-2245293.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Croissants proaspăt coapte"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bakery-dark/70 via-bakery-dark/50 to-bakery-dark/80" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-rose-400/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-cream-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />

      <div className="relative container-bakery section-padding pt-32 sm:pt-40">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-cream-200 text-sm font-medium mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-rose-400 rounded-full animate-pulse" />
            Coaptă cu suflet. Împărțită cu drag.
          </div>

          <h1 className="heading-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 animate-fade-in-up">
            Torturi și deserturi create pentru{' '}
            <span className="text-gradient bg-gradient-to-r from-rose-300 to-cream-300 bg-clip-text text-transparent">
              momente care contează
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-cream-200/80 leading-relaxed max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            De la aniversări și nunți până la dimineți liniștite cu o cafea bună,
            pregătim deserturi care arată spectaculos și au gustul pe care îl vei ține minte.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <a href="#order" className="btn-primary text-base">
              Comandă un tort
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#products" className="btn-secondary !text-white !border-white/30 hover:!bg-white/10 hover:!border-white/50 text-base">
              Descoperă colecția
            </a>
          </div>
        </div>

        {/* Trust bar */}
        <div className="mt-16 sm:mt-20 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {trustItems.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-4 py-3 bg-white/10 backdrop-blur-sm rounded-xl text-white/90 text-sm"
              >
                <item.icon className="w-5 h-5 text-rose-300 shrink-0" />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
