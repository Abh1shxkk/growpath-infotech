import React from 'react';
import { ArrowLeft, Calendar, User, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const articles = [
  { title: 'Getting Started with React 19', excerpt: 'Learn about the new features in React 19 and how to upgrade your projects.', author: 'Rahul Sharma', date: 'Dec 25, 2025', readTime: '8 min', category: 'React' },
  { title: 'Mastering TypeScript for Large Projects', excerpt: 'Best practices for using TypeScript in enterprise-level applications.', author: 'Priya Patel', date: 'Dec 22, 2025', readTime: '10 min', category: 'TypeScript' },
  { title: 'Introduction to Cloud-Native Development', excerpt: 'Understanding the principles of building cloud-native applications.', author: 'Amit Kumar', date: 'Dec 20, 2025', readTime: '7 min', category: 'Cloud' },
  { title: 'UI/UX Trends to Watch in 2026', excerpt: 'Upcoming design trends that will shape the digital landscape.', author: 'Sneha Gupta', date: 'Dec 18, 2025', readTime: '5 min', category: 'Design' },
  { title: 'Building RESTful APIs with Node.js', excerpt: 'A comprehensive guide to creating scalable APIs using Node.js and Express.', author: 'Vikram Singh', date: 'Dec 15, 2025', readTime: '12 min', category: 'Backend' },
  { title: 'Mobile-First Design Principles', excerpt: 'Why mobile-first approach is essential for modern web development.', author: 'Anita Desai', date: 'Dec 12, 2025', readTime: '6 min', category: 'Design' },
];

const Articles: React.FC = () => {
  return (
    <div className="min-h-screen bg-primary text-slate-300 py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <a href="#" onClick={() => window.history.back()} className="inline-flex items-center gap-2 text-accent hover:text-white mb-8 transition-colors">
          <ArrowLeft size={20} /> Back
        </a>
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">All Articles</h1>
          <p className="text-slate-400">Explore our collection of articles on technology, design, and development.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-secondary/50 rounded-xl border border-white/5 hover:border-accent/30 transition-all p-6"
            >
              <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full mb-4">
                {article.category}
              </span>
              <h3 className="text-lg font-bold text-white mb-3 group-hover:text-accent transition-colors">
                {article.title}
              </h3>
              <p className="text-slate-400 text-sm mb-4 line-clamp-2">{article.excerpt}</p>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1"><User size={12} /> {article.author}</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {article.readTime}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Articles;
