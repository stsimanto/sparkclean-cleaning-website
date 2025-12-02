
import React from 'react';
import { motion } from 'framer-motion';
import { Home, Building2, Sparkles, Sofa, Box, ShieldCheck } from 'lucide-react';

const services = [
  {
    icon: <Home className="w-6 h-6" />,
    title: "Home Cleaning",
    desc: "Routine housekeeping tailored to your lifestyle and schedule.",
  },
  {
    icon: <Building2 className="w-6 h-6" />,
    title: "Office Cleaning",
    desc: "Maintain a pristine workspace to boost productivity and morale.",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Deep Cleaning",
    desc: "A thorough top-to-bottom clean for a complete reset.",
  },
  {
    icon: <Sofa className="w-6 h-6" />,
    title: "Carpet & Sofa",
    desc: "Revive your fabrics with our specialized steam treatment.",
  },
  {
    icon: <Box className="w-6 h-6" />,
    title: "Move-In / Move-Out",
    desc: "Seamless transitions with guaranteed deposit-back cleaning.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Sanitization",
    desc: "Hospital-grade disinfection for maximum safety and hygiene.",
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-cream relative overflow-hidden">
      {/* Soft background blurs */}
      <div className="absolute top-20 left-0 w-[500px] h-[500px] bg-luxury rounded-full blur-[120px] opacity-50 mix-blend-multiply" />
      <div className="absolute bottom-20 right-0 w-[600px] h-[600px] bg-stone-200 rounded-full blur-[120px] opacity-50 mix-blend-multiply" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-primary mb-6 tracking-tight"
          >
            Curated Cleaning Services
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-secondary text-lg max-w-2xl mx-auto font-light"
          >
            Designed for discerning clients who value quality, discretion, and attention to detail.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-8 rounded-3xl border border-white/40 bg-white/40 backdrop-blur-sm transition-all duration-500 cursor-pointer hover:-translate-y-3 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1),0_0_30px_rgba(255,255,255,0.6)] hover:bg-white/80 hover:border-white/80"
            >
              {/* Subtle Gradient Overlay for 3D feel */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 w-14 h-14 rounded-2xl bg-white/60 shadow-sm flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white group-hover:scale-110 transition-all duration-500 ease-out border border-white/50">
                {service.icon}
              </div>
              
              <h3 className="relative z-10 text-xl font-bold text-primary mb-3 group-hover:translate-x-1 transition-transform duration-300">
                {service.title}
              </h3>
              
              <p className="relative z-10 text-secondary text-sm leading-relaxed group-hover:text-primary/80 transition-colors duration-300">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
