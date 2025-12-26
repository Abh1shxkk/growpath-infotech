import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowRight } from 'lucide-react';

const questions = [
  {
    question: "What is Custom Software Development and how can it grow my business?",
    answer: "Custom software development involves creating software specifically tailored to your business needs, processes, and goals. Unlike off-the-shelf software, it scales with your business, offers better integration, and provides a competitive edge by automating unique workflows."
  },
  {
    question: "How long does it take to create a professional web development project?",
    answer: "The timeline depends on the project's complexity. A standard informational website typically takes 4-6 weeks, while more complex web applications or e-commerce platforms can take 3-6 months. We follow an agile methodology to ensure timely delivery and regular updates."
  },
  {
    question: "What is a Digital Business Card and why is it better than paper?",
    answer: "A Digital Business Card is a modern way to share contact information via a link or QR code. It's better than paper because it's eco-friendly, instantly updateable, interactive (links to social media, websites), and never runs out of stock."
  },
  {
    question: "Can you help with Web Design to ensure my site is SEO-friendly and mobile-responsive?",
    answer: "Absolutely. We build all websites with SEO best practices in mind, including mobile responsiveness, fast loading speeds, clean code structure, and semantic HTML to ensure your site ranks well on search engines."
  },
  {
    question: "What technologies do you use for modern software development?",
    answer: "We utilize a modern tech stack including React, Next.js, Node.js, Python/Django, and cloud services like AWS and Azure. We select the best technologies based on specific project requirements for performance and scalability."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-[#050505]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Frequently Asked Questions (FAQ)</h2>
          <p className="text-slate-400">Everything you need to know about our services and process.</p>
        </div>

        <div className="space-y-4">
          {questions.map((q, index) => (
            <div key={index} className="border border-white/10 rounded-xl bg-white/5 overflow-hidden transition-colors hover:border-white/20">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className={`text-lg font-medium transition-colors ${openIndex === index ? 'text-accent' : 'text-slate-200'}`}>
                  {q.question}
                </span>
                <span className={`ml-4 flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-accent' : 'text-slate-400'}`}>
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-slate-400 leading-relaxed border-t border-white/5 pt-4">
                      {q.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
           <a href="#" className="inline-flex items-center text-accent font-semibold hover:text-white transition-colors">
              See More (10) <ArrowRight size={16} className="ml-2" />
           </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;