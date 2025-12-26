import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex items-center min-h-screen">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] bg-accent/10 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[500px] h-[500px] bg-blue-600/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Innovating the Future
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Let's Pinpoint The <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-500">
                Ideal Path
              </span> For Growth
            </h1>
            
            <p className="text-lg text-slate-400 mb-8 leading-relaxed max-w-xl">
              Our mission is to help individuals cultivate essential personal and professional skills within the dynamic field of technological development. Our purpose is to forge a vibrant, collaborative structure where students can freely unite, pursuing shared goals that enrich and strengthen the entire GrowPath InfoTech community.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 text-base font-bold text-primary bg-accent rounded-lg hover:bg-white transition-all transform hover:-translate-y-1 shadow-[0_0_20px_rgba(0,255,136,0.4)] flex items-center justify-center gap-2 group">
                Get Started
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 text-base font-bold text-white border border-white/20 rounded-lg hover:bg-white/5 transition-all flex items-center justify-center gap-2 group">
                <Play size={20} className="text-accent fill-accent/20" />
                View Projects
              </button>
            </div>
          </motion.div>

          {/* Visual/Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative"
          >
             <div className="relative w-full aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-purple-500/20 rounded-3xl blur-2xl transform rotate-6"></div>
                <div className="absolute inset-0 bg-secondary rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80" 
                    alt="Team collaboration on software development"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  
                  {/* Floating Stats Card */}
                  <div className="absolute top-6 left-6 p-4 bg-black/60 backdrop-blur-md rounded-xl border border-white/10">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                          <span className="text-accent text-lg">🚀</span>
                        </div>
                        <div>
                          <p className="text-white font-bold text-lg">50+</p>
                          <p className="text-slate-400 text-xs">Projects Delivered</p>
                        </div>
                     </div>
                  </div>

                  <div className="absolute bottom-6 right-6 p-4 bg-accent/10 backdrop-blur-md rounded-xl border border-accent/20">
                     <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-accent">Growth</span>
                        <span className="text-xs text-white font-bold">+128%</span>
                     </div>
                     <div className="h-1.5 w-40 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-[80%] bg-accent rounded-full"></div>
                     </div>
                  </div>
                </div>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;