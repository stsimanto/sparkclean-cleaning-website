import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Homes Cleaned', value: '450+' },
  { label: 'Value Delivered', value: '€500k+' },
  { label: 'Satisfaction Rate', value: '98%' },
  { label: 'Years Experience', value: '5+' },
];

const Stats: React.FC = () => {
  return (
    <div className="relative z-30 -mt-20 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="glass-panel rounded-3xl p-8 shadow-[0_20px_80px_rgba(0,0,0,0.1)] flex flex-wrap justify-between items-center gap-8 md:gap-0"
        >
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className={`flex-1 text-center md:border-r border-primary/10 last:border-none min-w-[140px]`}
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm font-medium text-secondary uppercase tracking-widest">
                  {stat.label}
                </div>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Stats;