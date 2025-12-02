import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Eleanor Rigby",
    role: "Architect",
    text: "The attention to detail is simply unmatched. They treat my home with the same care I do. Absolutely recommended."
  },
  {
    name: "James Holden",
    role: "CEO",
    text: "Professional, discreet, and incredibly thorough. Walking into my home after SparkClean has been there is the highlight of my week."
  },
  {
    name: "Sarah Connors",
    role: "Designer",
    text: "Finally, a cleaning service that understands the nuances of modern materials. Eco-friendly and effective."
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex flex-col justify-between"
            >
              <div className="mb-6">
                {[1, 2, 3, 4, 5].map(star => (
                  <span key={star} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>
              <p className="text-xl md:text-2xl font-light text-primary leading-relaxed mb-8">
                "{t.text}"
              </p>
              <div>
                <div className="font-bold text-primary">{t.name}</div>
                <div className="text-sm text-secondary">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;