
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

const Hero: React.FC = () => {
  const ref = useRef(null);
  
  // Scroll Parallax
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 1000], [0, 200]); 
  const yText = useTransform(scrollY, [0, 500], [0, 150]); 
  const opacityText = useTransform(scrollY, [0, 300], [1, 0]);

  // Mouse Parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 200 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    // Calculate normalized position from center (-0.5 to 0.5)
    const xPct = clientX / innerWidth - 0.5;
    const yPct = clientY / innerHeight - 0.5;
    
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  // Transform values for 3D effect on Content
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [5, -5]); // Tilt up/down
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-5, 5]); // Tilt left/right
  
  // Button specific amplified 3D effect
  const btnRotateX = useTransform(mouseYSpring, [-0.5, 0.5], [15, -15]);
  const btnRotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-15, 15]);
  
  // Transform values for Background (Moves opposite to content for depth)
  const bgX = useTransform(mouseXSpring, [-0.5, 0.5], ["-2%", "2%"]);
  const bgY = useTransform(mouseYSpring, [-0.5, 0.5], ["-2%", "2%"]);

  return (
    <section 
      ref={ref}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center perspective-1000"
      onMouseMove={handleMouseMove}
      style={{ perspective: '1000px' }}
    >
      {/* Background Image with Parallax & Mouse Movement */}
      <motion.div 
        style={{ 
          y: yBg, 
          scale: 1.1 
        }}
        className="absolute inset-0 z-0"
      >
        <motion.img 
          style={{ x: bgX, y: bgY }}
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/40" />
        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
      </motion.div>

      {/* Floating Particles (Wind Effect) */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight, 
              opacity: 0 
            }}
            animate={{ 
              x: [null, Math.random() * window.innerWidth + 100], 
              y: [null, Math.random() * window.innerHeight - 100],
              opacity: [0, 0.5, 0]
            }}
            transition={{ 
              duration: 15 + Math.random() * 20, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 5
            }}
            style={{
              translateX: useTransform(mouseXSpring, [-0.5, 0.5], [Math.random() * -30, Math.random() * 30]),
              translateY: useTransform(mouseYSpring, [-0.5, 0.5], [Math.random() * -30, Math.random() * 30]),
            }}
            className="absolute w-1 h-1 bg-white/40 rounded-full blur-[0.5px]"
          />
        ))}
      </div>

      {/* Content Container with 3D Tilt */}
      <motion.div 
        style={{ 
          opacity: opacityText,
          y: yText,
          rotateX,
          rotateY,
          z: 100
        }}
        className="relative z-20 text-center px-6 max-w-5xl mx-auto flex flex-col items-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full py-2 px-6 mb-8 shadow-2xl"
        >
           <div className="flex -space-x-3">
             {[1,2,3].map((i) => (
               <img key={i} src={`https://i.pravatar.cc/100?img=${10 + i}`} className="w-8 h-8 rounded-full border-2 border-white/50" alt="Client" />
             ))}
           </div>
           <div className="flex flex-col items-start text-xs text-white">
             <div className="flex text-yellow-400 gap-0.5">
               <Star className="w-3 h-3 fill-current" />
               <Star className="w-3 h-3 fill-current" />
               <Star className="w-3 h-3 fill-current" />
               <Star className="w-3 h-3 fill-current" />
               <Star className="w-3 h-3 fill-current" />
             </div>
             <span className="font-medium tracking-wide text-white/90">Trusted by 400+ Clients</span>
           </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-bold text-white mb-6 tracking-tighter drop-shadow-2xl"
          style={{ textShadow: "0 10px 30px rgba(0,0,0,0.5)" }}
        >
          Cleaning. Care. <br/>Comfort.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-xl md:text-2xl text-white/90 font-light mb-10 max-w-2xl leading-relaxed drop-shadow-lg"
        >
          Experience the ultimate peace of mind with our premium cleaning service designed for modern living.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row gap-6 perspective-500"
        >
          <motion.a
            href="#pricing"
            style={{
              rotateX: btnRotateX,
              rotateY: btnRotateY,
              transformStyle: "preserve-3d",
            }}
            whileHover={{ scale: 1.1, z: 50 }}
            whileTap={{ scale: 0.95 }}
            className="group relative bg-white text-primary px-10 py-5 rounded-full font-bold text-lg shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/50 flex items-center gap-3 overflow-hidden transition-colors duration-300"
          >
             {/* Subtle light sheen animation */}
             <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent -skew-x-12"
                initial={{ x: "-100%" }}
                whileHover={{ x: "200%" }}
                transition={{ duration: 1, ease: "easeInOut" }}
             />
             
             <span className="relative z-10 flex items-center gap-2">
               Book a Cleaning
               <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
             </span>
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Bottom gradient to blend with next section */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-cream to-transparent z-10" />
    </section>
  );
};

export default Hero;
