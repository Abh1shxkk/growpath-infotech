import React from 'react';
import { motion } from 'framer-motion';
import { Rocket } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <section className="py-32 relative overflow-hidden flex items-center justify-center">
       {/* Background Image */}
       <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&q=80" 
            alt="Team collaboration"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black"></div>
          {/* Grid Pattern */}
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(0, 255, 136, 0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
       </div>

       <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block p-4 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-8"
          >
             <Rocket className="w-10 h-10 text-accent" />
          </motion.div>
          
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
          >
            Looking forward to building <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-400">great things together!</span>
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto"
          >
            Join us! We're always eager to connect with new individuals on this fulfilling path of continuous learning and shared joy.
          </motion.p>

          <motion.button
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 bg-accent text-primary text-lg font-bold rounded-full shadow-[0_0_30px_rgba(0,255,136,0.4)] hover:shadow-[0_0_50px_rgba(0,255,136,0.6)] transition-all"
          >
            Explore Opportunities
          </motion.button>
       </div>
    </section>
  );
};

export default CTASection;