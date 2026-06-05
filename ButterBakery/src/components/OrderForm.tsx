import { type FormEvent, useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export default function OrderForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="order" className="section-padding bg-gradient-bakery">
      <div className="container-bakery">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Text */}
            <div>
              <span className="inline-block text-rose-500 font-medium text-sm tracking-wide uppercase mb-4">
                Comandă
              </span>
              <h2 className="heading-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-bakery-dark mb-6 leading-tight">
                Ai o sărbătoare în curând?
              </h2>
              <p className="text-bakery-muted text-lg leading-relaxed mb-8">
                Completează formularul și revenim cu o ofertă personalizată în aceeași zi.
              </p>

              <div className="space-y-4">
                {[
                  'Răspuns în aceeași zi',
                  'Consultanță gratuită pentru design',
                  'Livrare disponibilă în tot orașul',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-rose-100 rounded-full flex items-center justify-center shrink-0">
                      <CheckCircle className="w-4 h-4 text-rose-500" />
                    </div>
                    <span className="text-bakery-dark font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Form */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl shadow-warm-200/20 border border-cream-200/50">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="heading-serif text-2xl font-bold text-bakery-dark mb-3">
                    Mulțumim!
                  </h3>
                  <p className="text-bakery-muted">
                    Am primit cererea ta și te vom contacta în curând cu o ofertă personalizată.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-bakery-dark mb-1.5">
                        Nume
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        className="w-full px-4 py-3 bg-cream-50 border border-cream-200 rounded-xl text-bakery-dark placeholder:text-bakery-muted/50 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition-all"
                        placeholder="Numele tău"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-bakery-dark mb-1.5">
                        Telefon
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        className="w-full px-4 py-3 bg-cream-50 border border-cream-200 rounded-xl text-bakery-dark placeholder:text-bakery-muted/50 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition-all"
                        placeholder="+373 ..."
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-bakery-dark mb-1.5">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      className="w-full px-4 py-3 bg-cream-50 border border-cream-200 rounded-xl text-bakery-dark placeholder:text-bakery-muted/50 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition-all"
                      placeholder="email@exemplu.md"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="date" className="block text-sm font-medium text-bakery-dark mb-1.5">
                        Data evenimentului
                      </label>
                      <input
                        id="date"
                        type="date"
                        required
                        className="w-full px-4 py-3 bg-cream-50 border border-cream-200 rounded-xl text-bakery-dark focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="guests" className="block text-sm font-medium text-bakery-dark mb-1.5">
                        Număr estimativ de invitați
                      </label>
                      <input
                        id="guests"
                        type="number"
                        min="1"
                        className="w-full px-4 py-3 bg-cream-50 border border-cream-200 rounded-xl text-bakery-dark placeholder:text-bakery-muted/50 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition-all"
                        placeholder="ex: 50"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-bakery-dark mb-1.5">
                      Mesaj
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full px-4 py-3 bg-cream-50 border border-cream-200 rounded-xl text-bakery-dark placeholder:text-bakery-muted/50 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent transition-all resize-none"
                      placeholder="Descrie-ne desertul visurilor tale..."
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full text-base">
                    Solicită oferta
                    <Send className="w-5 h-5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
