import React from 'react';
import { Instagram, Twitter, Facebook, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-cream border-t border-primary/5 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
1st demo-cleaning website          <div className="col-span-2">
            <a href="#" className="text-2xl font-bold tracking-tighter text-primary block mb-6">
              SparkClean<span className="text-secondary font-light">Pro</span>
            </a>
            <p className="text-secondary max-w-sm leading-relaxed font-light">
              Elevating the standard of cleanliness for homes and offices.
              Experience the luxury of time and purity.
            </p>
          </div>

          <div>
            <h4 className="text-primary font-bold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-secondary hover:text-primary transition-colors">About</a></li>
              <li><a href="#" className="text-secondary hover:text-primary transition-colors">Services</a></li>
              <li><a href="#" className="text-secondary hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="text-secondary hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-primary font-bold mb-6">Connect</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-2 group cursor-pointer">
                <Instagram className="w-5 h-5 text-secondary group-hover:text-primary transition-colors" />
                <span className="text-secondary group-hover:text-primary transition-colors">Instagram</span>
              </li>
              <li className="flex items-center gap-2 group cursor-pointer">
                <Twitter className="w-5 h-5 text-secondary group-hover:text-primary transition-colors" />
                <span className="text-secondary group-hover:text-primary transition-colors">Twitter</span>
              </li>
              <li className="flex items-center gap-2 group cursor-pointer">
                <Facebook className="w-5 h-5 text-secondary group-hover:text-primary transition-colors" />
                <span className="text-secondary group-hover:text-primary transition-colors">Facebook</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-primary/5">
          <div className="text-secondary text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} SparkClean Pro. All rights reserved.
          </div>
          <a href="#" className="flex items-center gap-2 text-sm font-bold text-primary hover:text-secondary transition-colors">
            Back to Top <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;