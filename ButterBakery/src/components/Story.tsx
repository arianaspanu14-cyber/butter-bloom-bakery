const stats = [
  { value: '4.000+', label: 'Torturi realizate' },
  { value: '2.500+', label: 'Clienți mulțumiți' },
  { value: '98%', label: 'Rată de recomandare' },
  { value: '5 ani', label: 'De pasiune pentru cofetărie' },
];

export default function Story() {
  return (
    <section className="bg-gradient-bakery section-padding">
      <div className="container-bakery">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-warm-300/30">
              <img
                src="https://images.pexels.com/photos/3983579/pexels-photo-3983579.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Brutar la lucru"
                className="w-full h-[400px] sm:h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-rose-100 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-cream-200 rounded-2xl -z-10" />
          </div>

          {/* Right: Text */}
          <div>
            <span className="inline-block text-rose-500 font-medium text-sm tracking-wide uppercase mb-4">
              Povestea noastră
            </span>
            <h2 className="heading-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-bakery-dark mb-6 leading-tight">
              Deserturi care spun o poveste
            </h2>
            <p className="text-bakery-muted text-lg leading-relaxed mb-4">
              La Butter & Bloom Bakery nu urmăm rețete industriale.
            </p>
            <p className="text-bakery-muted text-lg leading-relaxed mb-10">
              Fiecare produs este realizat în atelierul nostru, în loturi mici,
              pentru a păstra gustul autentic și prospețimea ingredientelor.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm border border-cream-200/50 card-hover">
                  <div className="heading-serif text-2xl sm:text-3xl font-bold text-gradient bg-gradient-to-r from-rose-500 to-warm-600 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-bakery-muted text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
