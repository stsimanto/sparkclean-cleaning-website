import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Leaf, UserCheck, Shield } from 'lucide-react';

const features = [
  {
    icon: <UserCheck className="w-6 h-6" />,
    title: "Trusted Professionals",
    desc: "Rigorously vetted and trained experts you can trust in your personal space."
  },
  {
    icon: <Leaf className="w-6 h-6" />,
    title: "Eco-Friendly Products",
    desc: "Safe, non-toxic cleaning solutions for a healthy home environment."
  },
  {
    icon: <CheckCircle2 className="w-6 h-6" />,
    title: "100% Satisfaction",
    desc: "We don't stop until every corner meets our gold standard."
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Fully Insured",
    desc: "Complete peace of mind with our comprehensive liability coverage."
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-32 relative bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
             <h2 className="text-4xl md:text-6xl font-bold text-primary mb-8 leading-tight">
               Why <span className="text-secondary italic font-serif">SparkClean?</span>
             </h2>
             <p className="text-lg text-secondary mb-12 font-light leading-relaxed">
               We believe a clean home is the foundation of a clear mind. Our service goes beyond the surface to create a sanctuary for you and your family.
             </p>

             <div className="grid sm:grid-cols-2 gap-x-8 gap-y-12">
               {features.map((feature, idx) => (
                 <div key={idx} className="flex flex-col gap-4">
                   <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center text-primary shadow-sm">
                      {feature.icon}
                   </div>
                   <div>
                     <h4 className="text-lg font-bold text-primary mb-2">{feature.title}</h4>
                     <p className="text-sm text-secondary leading-relaxed">{feature.desc}</p>
                   </div>
                 </div>
               ))}
             </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] rounded-[3rem] overflow-hidden"
          >
             <img 
               src="https://images.unsplash.com/photo-1581578731117-104f2a41272c?auto=format&fit=crop&q=80&w=1000" 
               alt="Clean Aesthetic" 
               className="w-full h-full object-cover" 
             />
             
             {/* Glass Overlay Card */}
             <div className="absolute bottom-10 left-10 right-10 glass-panel p-8 rounded-3xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-secondary mb-1">Next Available Slot</p>
                    <p className="text-xl font-bold text-primary">Tomorrow, 9:00 AM</p>
                  </div>
                  <button className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                    <CheckCircle2 className="w-6 h-6" />
                  </button>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;