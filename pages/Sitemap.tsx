import React from 'react';
import { ArrowLeft, Home, Building, Briefcase, FolderOpen, FileText, Mail, Users } from 'lucide-react';

const sitemapData = [
  { name: 'Home', href: '#home', icon: Home },
  { name: 'Company', href: '#company', icon: Building },
  { name: 'Services', href: '#services', icon: Briefcase },
  { name: 'Projects', href: '#projects', icon: FolderOpen },
  { name: 'Careers', href: '#careers', icon: Users },
  { name: 'Blog', href: '#blogs', icon: FileText },
  { name: 'Contact', href: '#contact', icon: Mail },
];

const legalPages = [
  { name: 'Terms and Conditions', href: '/terms' },
  { name: 'Privacy Notice', href: '/privacy' },
  { name: 'Articles', href: '/articles' },
];

const Sitemap: React.FC = () => {
  return (
    <div className="min-h-screen bg-primary text-slate-300 py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <a href="#" onClick={() => window.history.back()} className="inline-flex items-center gap-2 text-accent hover:text-white mb-8 transition-colors">
          <ArrowLeft size={20} /> Back
        </a>
        
        <h1 className="text-4xl font-bold text-white mb-8">Sitemap</h1>
        <p className="text-slate-400 mb-12">A complete overview of all pages on our website.</p>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <Home size={20} className="text-accent" /> Main Pages
            </h2>
            <ul className="space-y-4">
              {sitemapData.map((item, index) => (
                <li key={index}>
                  <a 
                    href={item.href} 
                    className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50 border border-white/5 hover:border-accent/30 transition-all group"
                  >
                    <item.icon size={18} className="text-accent" />
                    <span className="text-slate-300 group-hover:text-accent transition-colors">{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <FileText size={20} className="text-accent" /> Legal & Resources
            </h2>
            <ul className="space-y-4">
              {legalPages.map((item, index) => (
                <li key={index}>
                  <a 
                    href={item.href} 
                    className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50 border border-white/5 hover:border-accent/30 transition-all group"
                  >
                    <FileText size={18} className="text-accent" />
                    <span className="text-slate-300 group-hover:text-accent transition-colors">{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sitemap;
