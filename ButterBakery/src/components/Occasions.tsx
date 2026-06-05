import { Cake, Gem, Baby, Building2 } from 'lucide-react';

const occasions = [
  {
    icon: Cake,
    title: 'Aniversări',
    description: 'Torturi personalizate care devin centrul atenției.',
    image: 'https://images.pexels.com/photos/37262561/pexels-photo-37262561/free-photo-of-delicious-pink-strawberry-cake-with-fruits.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'rose',
  },
  {
    icon: Gem,
    title: 'Nunți',
    description: 'Design elegant și gust impecabil.',
    image: 'https://images.pexels.com/photos/7248037/pexels-photo-7248037.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'warm',
  },
  {
    icon: Baby,
    title: 'Botezuri',
    description: 'Deserturi delicate și rafinate.',
    image: 'https://images.pexels.com/photos/37270604/pexels-photo-37270604/free-photo-of-elegant-berry-charlotte-cake-on-lace-tablecloth.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'cream',
  },
  {
    icon: Building2,
    title: 'Corporate',
    description: 'Evenimente, conferințe și lansări de produs.',
    image: 'https://images.pexels.com/photos/2372521/pexels-photo-2372521.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'warm',
  },
];

export default function Occasions() {
  return (
    <section id="occasions" className="section-padding bg-white">
      <div className="container-bakery">
        <div className="text-center mb-14">
          <span className="inline-block text-rose-500 font-medium text-sm tracking-wide uppercase mb-4">
            Ocazii speciale
          </span>
          <h2 className="heading-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-bakery-dark mb-4">
            Pentru fiecare ocazie
          </h2>
          <p className="text-bakery-muted text-lg max-w-xl mx-auto">
            Orice eveniment merită un desert pe măsură. Noi creăm experiențe dulci pentru fiecare moment important.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {occasions.map((item) => (
            <div
              key={item.title}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer card-hover"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bakery-dark/80 via-bakery-dark/30 to-transparent" />
              <div className="absolute inset-0 bg-rose-500/0 group-hover:bg-rose-500/10 transition-colors duration-500" />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="heading-serif text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="text-cream-200/80 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
