import { motion } from 'motion/react';
import { Facebook, Instagram, Twitter, Linkedin, Mail, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const footerLinks = {
  company: ['About Us', 'Our Team', 'Careers', 'Press', 'Blog'],
  services: ['Buy Property', 'Sell Property', 'Rent Property', 'Property Management', 'Valuation'],
  resources: ['Market Insights', 'Buyer Guide', 'Seller Guide', 'FAQ', 'Contact Us']
};

export function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing to our newsletter!');
  };

  return (
    <footer className="bg-[#3E3128] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h2 className="font-['Playfair_Display'] text-3xl mb-4" style={{ fontWeight: 700 }}>
              RK Realtors
            </h2>
            <p className="font-['Inter'] text-white/70 mb-6 max-w-sm">
              Your trusted partner in luxury real estate. Connecting dreams with premium properties since 2001.
            </p>
            
            {/* Newsletter */}
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <h4 className="font-['Inter'] text-white" style={{ fontWeight: 500 }}>
                Subscribe to Our Newsletter
              </h4>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/50 font-['Inter']"
                  required
                />
                <Button type="submit" className="bg-[#8A6A44] hover:bg-[#A98357] text-white">
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </form>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-['Playfair_Display'] text-lg mb-4" style={{ fontWeight: 600 }}>
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-['Inter'] text-white/70 hover:text-[#B89B72] transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-['Playfair_Display'] text-lg mb-4" style={{ fontWeight: 600 }}>
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-['Inter'] text-white/70 hover:text-[#B89B72] transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-['Playfair_Display'] text-lg mb-4" style={{ fontWeight: 600 }}>
              Resources
            </h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-['Inter'] text-white/70 hover:text-[#B89B72] transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="font-['Inter'] text-white/70 text-sm">
              © 2026 RK Realtors. All rights reserved.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#8A6A44] transition-all duration-300 group"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#8A6A44] transition-all duration-300 group"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#8A6A44] transition-all duration-300 group"
              >
                <Twitter className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#8A6A44] transition-all duration-300 group"
              >
                <Linkedin className="w-5 h-5 text-white" />
              </a>
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="font-['Inter'] text-white/70 hover:text-[#B89B72] transition-colors duration-300 text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="font-['Inter'] text-white/70 hover:text-[#B89B72] transition-colors duration-300 text-sm"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
