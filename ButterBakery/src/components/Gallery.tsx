const galleryItems = [
  {
    src: 'https://images.pexels.com/photos/7711168/pexels-photo-7711168.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Tort minimalist',
    span: 'aspect-[3/4]',
  },
  {
    src: 'https://images.pexels.com/photos/7248037/pexels-photo-7248037.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Tort floral',
    span: 'aspect-square',
  },
  {
    src: 'https://images.pexels.com/photos/37262561/pexels-photo-37262561/free-photo-of-delicious-pink-strawberry-cake-with-fruits.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Tort modern',
    span: 'aspect-[4/5]',
  },
  {
    src: 'https://images.pexels.com/photos/4880055/pexels-photo-4880055.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Cheesecake',
    span: 'aspect-square',
  },
  {
    src: 'https://images.pexels.com/photos/34208220/pexels-photo-34208220/free-photo-of-freshly-baked-croissants-with-rustic-style.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Croissante',
    span: 'aspect-[3/4]',
  },
  {
    src: 'https://images.pexels.com/photos/16604552/pexels-photo-16604552.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Coffee Bar',
    span: 'aspect-[4/5]',
  },
  {
    src: 'https://images.pexels.com/photos/29851862/pexels-photo-29851862/free-photo-of-elegant-berry-and-floral-decorated-cake.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Tort elegant',
    span: 'aspect-square',
  },
  {
    src: 'https://images.pexels.com/photos/30939464/pexels-photo-30939464.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Pregătire artizanală',
    span: 'aspect-[3/4]',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding bg-bakery-bg">
      <div className="container-bakery">
        <div className="text-center mb-14">
          <span className="inline-block text-rose-500 font-medium text-sm tracking-wide uppercase mb-4">
            Galerie
          </span>
          <h2 className="heading-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-bakery-dark mb-4">
            O privire în atelier
          </h2>
          <p className="text-bakery-muted text-lg max-w-xl mx-auto">
            Fiecare creație este unică — la fel ca momentul pentru care este destinată.
          </p>
        </div>

        <div className="masonry-grid">
          {galleryItems.map((item, i) => (
            <div key={i} className="masonry-item">
              <div className="group relative rounded-2xl overflow-hidden cursor-pointer card-hover">
                <img
                  src={item.src}
                  alt={item.alt}
                  className={`w-full ${item.span} object-cover transition-transform duration-700 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-bakery-dark/0 group-hover:bg-bakery-dark/30 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="px-5 py-2.5 bg-white/90 backdrop-blur-sm rounded-full text-bakery-dark text-sm font-medium">
                    {item.alt}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
