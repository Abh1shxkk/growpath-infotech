import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Smartphone, Globe, ShoppingCart } from 'lucide-react';

const projects = [
  {
    icon: Smartphone,
    title: 'ODS (On Demand Service)',
    description: 'An application connects users with service providers for home tasks like plumbing, cleaning, or electrical work. It allows users to book, schedule, track, and pay for services conveniently through their mobile device, offering a streamlined and efficient solution.',
    status: 'ODS is Live Now......',
    tags: ['Mobile App', 'Service Platform', 'Booking System'],
    color: 'from-blue-500 to-cyan-500',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80',
  },
  {
    icon: Globe,
    title: 'ATS Trader (Website)',
    description: 'ATS Trader manufactures and sells tile adhesive, grout, and epoxy. It likely includes a product catalog with detailed specifications, project showcase galleries, and a blog with tips and guides. The site also likely provides contact information.',
    status: null,
    tags: ['Website', 'E-commerce', 'Product Catalog'],
    color: 'from-purple-500 to-pink-500',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80',
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Website',
    description: 'An e-commerce website with order tracking allows customers to buy products online and then monitor their shipment\'s journey in real-time. It typically provides a unique tracking number, updates on the order\'s status, and an estimated delivery date to enhance the customer experience.',
    status: null,
    tags: ['E-commerce', 'Order Tracking', 'Online Store'],
    color: 'from-accent to-green-500',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80',
  },
];

const Portfolio: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-primary relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-secondary to-transparent pointer-events-none -z-0"></div>
      <div className="absolute top-[10%] left-[-5%] w-[300px] h-[300px] bg-purple-600/10 rounded-full mix-blend-screen filter blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-accent font-semibold tracking-wide uppercase text-sm mb-3">Our Projects</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">Our Portfolio</h3>
          <p className="text-slate-400">
            A showcase of our recent software development projects, built to solve real-world problems and drive business success.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="group relative rounded-2xl bg-secondary/50 border border-white/5 hover:border-accent/30 transition-all duration-300 backdrop-blur-sm overflow-hidden"
            >
              {/* Project Image */}
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-30 group-hover:opacity-40 transition-opacity`}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent"></div>
              </div>
              
              <div className="p-8 -mt-6 relative">
                <div className="w-16 h-16 rounded-2xl bg-secondary border border-white/10 flex items-center justify-center mb-6 shadow-xl">
                  <project.icon className="w-8 h-8 text-accent" />
                </div>

                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                  {project.title}
                </h4>

                {project.status && (
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold mb-4">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
                    </span>
                    {project.status}
                  </div>
                )}

                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="px-3 py-1 rounded-full bg-white/5 text-slate-300 text-xs">
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-accent transition-colors">
                  View Project
                  <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
