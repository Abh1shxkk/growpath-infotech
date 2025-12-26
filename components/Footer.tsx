import React from 'react';
import { Linkedin, Twitter, Instagram, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#000000] text-slate-400 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
               <div className="w-8 h-8 rounded bg-accent flex items-center justify-center text-primary font-bold">GP</div>
               <span className="text-xl font-bold text-white">GrowPath InfoTech</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Forging a vibrant, collaborative structure where students and professionals unite to pursue shared goals.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col md:items-center space-y-4">
             <h4 className="text-white font-semibold mb-2">Quick Links</h4>
             <ul className="space-y-2 text-sm md:text-center">
                <li><a href="#" className="hover:text-accent transition-colors">Terms and Conditions</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Privacy Notice</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Articles</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">SiteMap</a></li>
             </ul>
          </div>

          {/* Social */}
          <div className="flex flex-col md:items-end space-y-4">
            <h4 className="text-white font-semibold mb-2">Connect with us!</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm">
          <p>Copyright © 2025. GrowPath InfoTech Private Limited</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;