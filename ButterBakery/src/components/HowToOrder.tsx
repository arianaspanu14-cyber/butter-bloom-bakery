import { MessageSquare, Palette, ChefHat, Truck } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    number: '1',
    title: 'Alegi produsul',
    description: 'Alegi produsul sau ne trimiți inspirația ta.',
  },
  {
    icon: Palette,
    number: '2',
    title: 'Stabilim designul',
    description: 'Stabilim designul și detaliile.',
  },
  {
    icon: ChefHat,
    number: '3',
    title: 'Pregătim desertul',
    description: 'Pregătim desertul în laboratorul nostru.',
  },
  {
    icon: Truck,
    number: '4',
    title: 'Ridici sau livrăm',
    description: 'Ridici comanda sau alegi livrarea.',
  },
];

export default function HowToOrder() {
  return (
    <section className="section-padding bg-white">
      <div className="container-bakery">
        <div className="text-center mb-14">
          <span className="inline-block text-rose-500 font-medium text-sm tracking-wide uppercase mb-4">
            Simplu și rapid
          </span>
          <h2 className="heading-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-bakery-dark mb-4">
            Cum comand?
          </h2>
          <p className="text-bakery-muted text-lg max-w-xl mx-auto">
            Patru pași simpli între tine și desertul perfect.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-px bg-gradient-to-r from-cream-300 via-rose-200 to-cream-300" />

          {steps.map((step) => (
            <div key={step.number} className="relative text-center group">
              <div className="relative inline-flex items-center justify-center w-16 h-16 bg-rose-50 rounded-2xl mb-5 mx-auto group-hover:bg-rose-100 transition-colors duration-300 ring-4 ring-white shadow-sm">
                <step.icon className="w-7 h-7 text-rose-500" />
                <span className="absolute -top-2 -right-2 w-7 h-7 bg-rose-400 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-sm">
                  {step.number}
                </span>
              </div>
              <h3 className="heading-serif text-lg font-semibold text-bakery-dark mb-2">
                {step.title}
              </h3>
              <p className="text-bakery-muted text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
