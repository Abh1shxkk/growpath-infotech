import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Lightbulb, Award, Users, Shield, Rocket, Clock, DollarSign, CheckCircle, Lock, Server } from 'lucide-react';

const processSteps = [
  { step: '1', title: 'Choose', desc: 'Pick from 2 curated layouts aligned to your brand.' },
  { step: '2', title: 'Convert to live link', desc: 'We turn your chosen layout into a responsive build.' },
  { step: '3', title: 'Adjust', desc: 'Extra modifications and polishing based on feedback.' },
  { step: '4', title: 'Launch', desc: 'We deploy and handover with documentation.' },
];

const coreValues = [
  { icon: Lightbulb, title: 'Innovation', desc: 'We push the boundaries of technology.' },
  { icon: Award, title: 'Quality', desc: 'We deliver excellence in every line of code.' },
  { icon: Shield, title: 'Integrity', desc: 'We operate with honesty and transparency.' },
  { icon: Users, title: 'Collaboration', desc: 'We believe in the power of teamwork.' },
];

const functionalities = [
  { icon: Award, title: 'World-class services', desc: 'Expert teams deliver outstanding outcomes.' },
  { icon: Clock, title: 'Timely deliverables', desc: 'Predictable timelines with transparent comms.' },
  { icon: DollarSign, title: 'Cost-effective', desc: 'Optimized solutions and reusable components.' },
  { icon: CheckCircle, title: 'High quality', desc: 'Standardized practices and code reviews.' },
  { icon: Lock, title: 'Highly secure', desc: 'OWASP-guided security across the stack.' },
  { icon: Server, title: 'Scalable architecture', desc: 'Cloud-ready design for future growth.' },
];

const About: React.FC = () => {
  return (
    <section id="company" className="py-24 bg-primary relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-secondary to-transparent pointer-events-none -z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-accent font-semibold tracking-wide uppercase text-sm mb-3">About Us</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">GrowPath InfoTech</h3>
          <p className="text-slate-400">A Software Development Company</p>
        </div>

        {/* Who We Are */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-8 mb-16"
        >
          <div className="bg-secondary/50 backdrop-blur-sm rounded-2xl p-8 border border-white/5">
            <h4 className="text-2xl font-bold text-white mb-4">Who we are</h4>
            <p className="text-slate-400 leading-relaxed">
              A technology-oriented, software development company, GrowPath InfoTech provides customized software services. With a highly dedicated team, we deliver standard solutions and undergo all phases of SDLC for dozens of custom projects—planning, designing, creating, testing and delivering. We build software applications and websites with unmatched quality and offer online marketing & website designing solutions. We are open, friendly and dynamic, fostering the latest technology with an excellent working environment.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/5">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80" 
              alt="Team working together"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Custom Web Design Process */}
        <div className="mb-16">
          <h4 className="text-2xl font-bold text-white text-center mb-10">Custom Web Design Process</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative p-6 rounded-2xl bg-secondary/50 border border-white/5 hover:border-accent/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mb-4 text-accent font-bold text-xl group-hover:bg-accent group-hover:text-primary transition-all">
                  {item.step}
                </div>
                <h5 className="text-lg font-bold text-white mb-2">{item.title}</h5>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-secondary/50 backdrop-blur-sm rounded-2xl p-8 border border-white/5 hover:border-accent/30 transition-all"
          >
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
              <Target className="w-7 h-7 text-accent" />
            </div>
            <h4 className="text-xl font-bold text-white mb-4">Our Mission</h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              To deliver innovative, high-quality, and cost-effective software solutions that drive business growth and provide a competitive edge for our clients worldwide. We are committed to a client-centric approach, leveraging cutting-edge technology to solve real-world problems.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-secondary/50 backdrop-blur-sm rounded-2xl p-8 border border-white/5 hover:border-accent/30 transition-all"
          >
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
              <Eye className="w-7 h-7 text-accent" />
            </div>
            <h4 className="text-xl font-bold text-white mb-4">Our Vision</h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              To be a globally recognized leader in the software development industry, known for our integrity, innovation, and commitment to excellence. We aim to shape a better future by creating technology that is both transformative and responsible.
            </p>
          </motion.div>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <h4 className="text-2xl font-bold text-white text-center mb-10">Core Values</h4>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-secondary/30 border border-white/5 hover:border-accent/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-all">
                  <value.icon className="w-6 h-6 text-accent" />
                </div>
                <h5 className="text-white font-bold mb-2">{value.title}</h5>
                <p className="text-slate-400 text-xs">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Our Functionalities */}
        <div>
          <h4 className="text-2xl font-bold text-white text-center mb-4">Our Functionalities</h4>
          <p className="text-slate-400 text-center max-w-2xl mx-auto mb-10">
            We provide market-leading software solutions in domains including healthcare, education, finance, entertainment, retail and law enforcement.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {functionalities.map((func, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-4 p-5 rounded-xl bg-secondary/30 border border-white/5 hover:border-accent/30 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <func.icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h5 className="text-white font-semibold mb-1">{func.title}</h5>
                  <p className="text-slate-400 text-sm">{func.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
