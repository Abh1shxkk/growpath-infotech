import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sliders, DollarSign, Award, ShieldCheck } from 'lucide-react';

const CountUp = ({ to, suffix = '' }: { to: number, suffix?: string }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const end = to;
            const duration = 2000;
            const increment = end / (duration / 16); // 60fps

            const timer = setInterval(() => {
                start += increment;
                if (start >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 16);
            return () => clearInterval(timer);
        }
    }, [isInView, to]);

    return <span ref={ref}>{count}{suffix}</span>;
}

const benefits = [
  {
    icon: Sliders,
    title: "On Demand, Flexible",
    description: "Choose the best-fit remote team as your business demands",
    stat: null
  },
  {
    icon: DollarSign,
    title: "Cost Effective",
    description: "Derive up to 30% business savings with our competitive offerings",
    stat: 30,
    suffix: "%"
  },
  {
    icon: Award,
    title: "IT Experts",
    description: "Scale up with engineers skilled across various technology",
    stat: null
  },
  {
    icon: ShieldCheck,
    title: "Estimate Risk",
    description: "Achieve success with agile project management and consistent delivery",
    stat: null
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary to-[#050505]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Why <span className="text-accent">GrowPath</span> InfoTech?</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-secondary/40 backdrop-blur-md rounded-2xl p-8 border border-white/5 hover:border-accent/50 transition-all duration-300 group hover:-translate-y-2"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent/20 to-blue-500/10 flex items-center justify-center mb-6 group-hover:from-accent group-hover:to-blue-500 transition-all duration-300">
                <benefit.icon className="text-accent w-8 h-8 group-hover:text-primary transition-colors" />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">
                {benefit.title}
              </h3>
              
              {benefit.stat && (
                <div className="text-4xl font-extrabold text-white mb-2">
                   <CountUp to={benefit.stat} suffix={benefit.suffix} />
                </div>
              )}

              <p className="text-slate-400 text-sm">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;