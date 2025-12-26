import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';

const blogs = [
  {
    title: 'The Future of Web Development in 2025',
    excerpt: 'Explore the latest trends shaping web development, from AI-powered tools to serverless architectures and beyond.',
    author: 'Rahul Sharma',
    date: 'Dec 20, 2025',
    readTime: '5 min read',
    category: 'Technology',
    color: 'from-blue-500 to-cyan-500',
    image: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=500&q=80',
  },
  {
    title: 'Why UI/UX Design Matters for Business Success',
    excerpt: 'Discover how great design can transform user experience and drive conversions for your digital products.',
    author: 'Priya Patel',
    date: 'Dec 15, 2025',
    readTime: '4 min read',
    category: 'Design',
    color: 'from-purple-500 to-pink-500',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&q=80',
  },
  {
    title: 'Building Scalable Applications with Cloud Architecture',
    excerpt: 'Learn best practices for designing cloud-native applications that can handle millions of users.',
    author: 'Amit Kumar',
    date: 'Dec 10, 2025',
    readTime: '6 min read',
    category: 'Cloud',
    color: 'from-accent to-emerald-500',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&q=80',
  },
];

const Blog: React.FC = () => {
  return (
    <section id="blogs" className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-[#0a0a0a] to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-accent font-semibold tracking-wide uppercase text-sm mb-3">Our Blog</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">Latest Insights</h3>
          <p className="text-slate-400">Stay updated with the latest trends, tips, and insights from our team of experts.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group bg-secondary/50 rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-300 overflow-hidden"
            >
              {/* Image */}
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={blog.image} 
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent"></div>
                <span className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs text-white font-medium">
                  {blog.category}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> {blog.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} /> {blog.readTime}
                  </span>
                </div>

                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors line-clamp-2">
                  {blog.title}
                </h4>

                <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
                  {blog.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="flex items-center gap-2 text-sm text-slate-400">
                    <User size={14} /> {blog.author}
                  </span>
                  <a href="#" className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-white transition-colors">
                    Read More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 border border-accent/50 text-accent rounded-lg font-semibold hover:bg-accent hover:text-primary transition-all">
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
};

export default Blog;
