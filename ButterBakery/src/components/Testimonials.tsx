import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
  {
    text: 'Am comandat tortul pentru aniversarea fiicei mele și a fost exact cum ni l-am imaginat. Toți invitații au întrebat de unde este.',
    author: 'Elena M.',
  },
  {
    text: 'Cele mai bune croissante pe care le-am încercat în ultimii ani. Se simte diferența dintre artizanal și industrial.',
    author: 'Victor C.',
  },
  {
    text: 'Atmosferă superbă, cafea excelentă și deserturi care arată ca niște opere de artă.',
    author: 'Diana R.',
  },
  {
    text: 'Comunicare impecabilă și livrare la timp. Recomand cu încredere.',
    author: 'Andrei P.',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setActive((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <section className="section-padding bg-gradient-bakery">
      <div className="container-bakery">
        <div className="text-center mb-14">
          <span className="inline-block text-rose-500 font-medium text-sm tracking-wide uppercase mb-4">
            Recenzii
          </span>
          <h2 className="heading-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-bakery-dark mb-4">
            Ce spun clienții noștri
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Main testimonial */}
          <div className="relative bg-white rounded-3xl p-8 sm:p-12 shadow-xl shadow-warm-200/30 border border-cream-200/50">
            <Quote className="absolute top-6 left-6 w-10 h-10 text-cream-200" />

            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>

            <p className="heading-serif text-xl sm:text-2xl text-bakery-dark text-center leading-relaxed mb-8 italic">
              "{testimonials[active].text}"
            </p>

            <p className="text-bakery-muted font-medium text-center">
              — {testimonials[active].author}
            </p>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-cream-300 flex items-center justify-center text-bakery-muted hover:bg-cream-100 hover:text-bakery-dark transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      i === active ? 'bg-rose-400 w-8' : 'bg-cream-300 hover:bg-cream-400'
                    }`}
                    aria-label={`Testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-cream-300 flex items-center justify-center text-bakery-muted hover:bg-cream-100 hover:text-bakery-dark transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
