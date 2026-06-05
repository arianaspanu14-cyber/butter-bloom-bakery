import { ShoppingBag } from 'lucide-react';

const products = [
  {
    name: 'Berry Cloud Cake',
    description: 'Blaturi pufoase, cremă fină de vanilie și fructe proaspete.',
    image: 'https://images.pexels.com/photos/9939073/pexels-photo-9939073.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'Popular',
  },
  {
    name: 'Midnight Chocolate',
    description: 'Ciocolată belgiană, mousse aerat și glazură lucioasă.',
    image: 'https://images.pexels.com/photos/7711168/pexels-photo-7711168.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'Bestseller',
  },
  {
    name: 'Vanilla Dream',
    description: 'Un desert delicat inspirat de gusturile copilăriei.',
    image: 'https://images.pexels.com/photos/6794609/pexels-photo-6794609.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: null,
  },
  {
    name: 'Salted Caramel Bliss',
    description: 'Echilibrul perfect dintre dulce și sărat.',
    image: 'https://images.pexels.com/photos/4880055/pexels-photo-4880055.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'Nou',
  },
  {
    name: 'Signature Croissant',
    description: 'Croissant cu unt franțuzesc și crustă crocantă.',
    image: 'https://images.pexels.com/photos/27304301/pexels-photo-27304301.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'Signature',
  },
  {
    name: 'Bloom Latte',
    description: 'Cafeaua preferată a clienților noștri.',
    image: 'https://images.pexels.com/photos/16604552/pexels-photo-16604552.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: null,
  },
];

export default function Products() {
  return (
    <section id="products" className="section-padding bg-bakery-bg">
      <div className="container-bakery">
        <div className="text-center mb-14">
          <span className="inline-block text-rose-500 font-medium text-sm tracking-wide uppercase mb-4">
            Creațiile noastre
          </span>
          <h2 className="heading-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-bakery-dark mb-4">
            Cele mai iubite creații
          </h2>
          <p className="text-bakery-muted text-lg max-w-xl mx-auto">
            Fiecare produs este o lucrare de artă comestibilă, realizată cu pasiune și ingrediente premium.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product) => (
            <div
              key={product.name}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-cream-200/50 card-hover"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.tag && (
                  <span className="absolute top-4 left-4 px-3 py-1 bg-rose-400 text-white text-xs font-medium rounded-full">
                    {product.tag}
                  </span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-bakery-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <a
                    href="#order"
                    className="flex items-center gap-2 px-4 py-2 bg-white rounded-full text-bakery-dark text-sm font-medium shadow-lg hover:bg-rose-50 transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Comandă
                  </a>
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="heading-serif text-lg font-semibold text-bakery-dark mb-2">
                  {product.name}
                </h3>
                <p className="text-bakery-muted text-sm leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
