import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Palette, GraduationCap, CreditCard, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: "Website Development",
    description: "At Growpath Infotech, We design and develop user-friendly, bespoke websites with a results-driven, SEO-focused strategy, bringing robust technical expertise to set you on the path to online success.",
    color: "text-blue-400",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80"
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "At Growpath Infotech, We craft exceptional, research-driven UI/UX designs to create seamless, visually appealing, and highly functional interfaces. Partner with us to elevate your digital presence and drive results.",
    color: "text-purple-400",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80"
  },
  {
    icon: GraduationCap,
    title: "Skill Development",
    description: "At Growpath Infotech, We believe certificates are more than documents. We provide secure, verifiable, and professionally crafted credentials that prove enhanced skills, launching new opportunities and success.",
    color: "text-accent",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=80"
  },
  {
    icon: CreditCard,
    title: "Digital Card Design",
    description: "Celebrate your special moments with our personalized card services. We craft beautifully customized invitation and greeting cards for every occasion, ensuring your celebrations leave a lasting impression.",
    color: "text-pink-400",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=400&q=80"
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-primary relative">
       <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-secondary to-transparent pointer-events-none -z-0"></div>
       
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-accent font-semibold tracking-wide uppercase text-sm mb-3">What We Do</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">Our Services</h3>
          <p className="text-slate-400">
            Comprehensive digital solutions designed to propel your business forward in an ever-evolving technological landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="group relative rounded-2xl bg-secondary/50 border border-white/5 hover:border-accent/30 transition-all duration-300 backdrop-blur-sm overflow-hidden"
            >
              {/* Service Image */}
              <div className="h-40 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-transparent"></div>
              </div>
              
              <div className="p-8 pt-4 relative">
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>
              
              <div className={`w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 -mt-12 relative z-10 border border-white/10`}>
                <service.icon className={`w-7 h-7 ${service.color}`} />
              </div>
              
              <h4 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                {service.title}
              </h4>
              
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              
              <a href="#" className="inline-flex items-center text-sm font-semibold text-white group-hover:text-accent transition-colors">
                Learn More 
                <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
              </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;