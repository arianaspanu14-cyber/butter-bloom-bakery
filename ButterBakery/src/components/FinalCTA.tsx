import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="relative section-padding overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/2245293/pexels-photo-2245293.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-bakery-dark/80" />
      </div>

      <div className="relative container-bakery text-center">
        <h2 className="heading-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
          Transformă orice eveniment într-o amintire dulce
        </h2>
        <p className="text-cream-200/80 text-lg max-w-xl mx-auto mb-10">
          Deserturi artizanale, realizate cu grijă și livrate la timp.
        </p>
        <a href="#order" className="btn-primary text-base">
          Comandă acum
          <ArrowRight className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}
