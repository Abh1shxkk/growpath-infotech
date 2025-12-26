import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Terminal, Coffee, ArrowRight } from 'lucide-react';

const jobs = [
  {
    icon: Code,
    title: 'Web Developer',
    description: 'At Growpath Infotech, we design and develop bespoke websites that are a breeze to navigate on any device, significantly enhancing user experience. We bring to the table robust technical expertise.',
    status: 'open',
    color: 'text-blue-400',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&q=80',
  },
  {
    icon: Palette,
    title: 'UI/UX Designer',
    description: 'At Growpath Infotech, we specialize in crafting exceptional UI/UX designs that transform user journeys into seamless and delightful experiences.',
    status: 'closed',
    color: 'text-purple-400',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80',
  },
  {
    icon: Terminal,
    title: 'Python Developer',
    description: 'At Growpath Infotech, we believe a certificate is more than just a document; it\'s a powerful testament to truly enhanced skills and a launchpad for new opportunities.',
    status: 'open',
    color: 'text-accent',
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&q=80',
  },
  {
    icon: Coffee,
    title: 'Java Developer',
    description: 'Celebrate life\'s special moments with our personalized card services, designed for every occasion—from birthdays and weddings to anniversaries, poojas, and festive events.',
    status: 'open',
    color: 'text-orange-400',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80',
  },
];

const Career: React.FC = () => {
  return (
    <section id="careers" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] to-primary"></div>
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-accent/5 rounded-full mix-blend-screen filter blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-accent font-semibold tracking-wide uppercase text-sm mb-3">Career</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">Jobs at GrowPath InfoTech</h3>
          <p className="text-slate-400">
            The evolution of technology brings greater challenges. Join our team and be part of the innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative rounded-2xl bg-secondary/50 border border-white/5 hover:border-accent/30 transition-all duration-300 backdrop-blur-sm overflow-hidden"
            >
              {/* Job Image */}
              <div className="h-40 overflow-hidden relative">
                <img 
                  src={job.image} 
                  alt={job.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/60 to-transparent"></div>
                <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
                  job.status === 'open' 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                    : 'bg-red-500/20 text-red-400 border border-red-500/30'
                }`}>
                  {job.status === 'open' ? 'Open' : 'No Opening'}
                </span>
              </div>

              <div className="p-6">
              <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 -mt-10 relative z-10 border border-white/10`}>
                <job.icon className={`w-6 h-6 ${job.color}`} />
              </div>

              <h4 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                {job.title}
              </h4>

              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {job.description}
              </p>

              {job.status === 'open' ? (
                <button className="inline-flex items-center gap-2 px-6 py-3 bg-accent/10 text-accent rounded-lg font-semibold text-sm hover:bg-accent hover:text-primary transition-all group/btn">
                  Apply Now
                  <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              ) : (
                <button disabled className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 text-slate-500 rounded-lg font-semibold text-sm cursor-not-allowed">
                  No Opening
                </button>
              )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Career;
