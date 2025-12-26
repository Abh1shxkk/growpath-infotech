import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, TrendingUp, UserPlus, Server } from 'lucide-react';

const features = [
  {
    title: "User-Oriented Approach",
    description: "We specialize in crafting custom software solutions, meticulously tailored to your unique requirements. Our approach is designed to foster seamless cooperation and significantly reduce potential conflicts within your operations.",
    icon: UserCheck,
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80"
  },
  {
    title: "Agile Based Decision Making",
    description: "Our value-driven approach to custom software development is rooted in meticulous strategic planning, ensuring the delivery of consistently high-quality solutions. We maintain rigorous oversight across all critical aspects.",
    icon: TrendingUp,
    img: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&q=80"
  },
  {
    title: "Team Augmentation",
    description: "Our flexible engagement models empower clients to seamlessly access the on-demand expertise of our highly skilled software engineers. With deep specialization in global software outsourcing.",
    icon: UserPlus,
    img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80"
  },
  {
    title: "Cloud & DevOps",
    description: "Achieve seamless digital transformation for your business processes through our cloud-native and DevOps-centric approach. We are committed to streamlining your automation.",
    icon: Server,
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80"
  }
];

const Innovation: React.FC = () => {
  return (
    <section className="py-24 bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-6"
          >
            We've brought <span className="text-accent">innovation</span> directly to your doorstep
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg"
          >
            From concept to code, we apply Design Thinking principles and real-world creative solutions, resulting in software that genuinely innovates.
          </motion.p>
        </div>

        <div className="space-y-24">
          {features.map((feature, index) => (
            <div key={index} className={`flex flex-col lg:flex-row items-center gap-12 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              
              {/* Text Side */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex-1"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary border border-white/10 mb-6 shadow-lg shadow-accent/5 text-accent">
                   <feature.icon size={32} />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed text-lg">{feature.description}</p>
              </motion.div>

              {/* Image Side */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex-1 w-full"
              >
                <div className="relative group">
                  <div className="absolute inset-0 bg-accent/20 rounded-2xl blur-xl group-hover:bg-accent/30 transition-colors duration-500"></div>
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-video">
                     <img 
                       src={feature.img} 
                       alt={feature.title}
                       className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Innovation;