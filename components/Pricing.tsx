import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Essential',
    price: '$89',
    desc: 'For maintaining a tidy space.',
    features: ['Weekly or Bi-weekly', 'Surface cleaning', 'Dusting & Vacuuming', 'Kitchen & Bath sanitization'],
    popular: false,
  },
  {
    name: 'Premium',
    price: '$149',
    desc: 'Our most popular deep clean.',
    features: ['All Essential features', 'Deep scrub of bathrooms', 'Interior windows', 'Linen change', 'Eco-friendly supplies'],
    popular: true,
  },
  {
    name: 'Signature',
    price: '$299',
    desc: 'The ultimate home reset.',
    features: ['All Premium features', 'Inside oven & fridge', 'Cabinet organization', 'Balcony cleaning', 'Priority scheduling'],
    popular: false,
  }
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Transparent Investment</h2>
          <p className="text-secondary font-light">Select the level of care your home deserves.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`relative p-10 rounded-3xl border transition-all duration-300 ${
                plan.popular 
                  ? 'bg-white border-primary/10 shadow-2xl shadow-stone-200 scale-105 z-10' 
                  : 'bg-transparent border-primary/5 hover:bg-white hover:border-primary/10'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-4 py-1 rounded-full tracking-widest uppercase">
                  Recommended
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-lg font-medium text-secondary mb-2">{plan.name}</h3>
                <div className="text-5xl font-bold text-primary mb-2">{plan.price}</div>
                <p className="text-sm text-secondary/70">{plan.desc}</p>
              </div>

              <ul className="space-y-4 mb-10">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-primary/80">
                    <Check className="w-5 h-5 shrink-0 text-primary" />
                    {feat}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-xl font-bold text-sm transition-all duration-300 ${
                  plan.popular 
                    ? 'bg-primary text-white hover:bg-black shadow-lg' 
                    : 'bg-luxury/30 text-primary hover:bg-primary hover:text-white'
                }`}
              >
                Choose Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;