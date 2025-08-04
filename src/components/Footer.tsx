import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Devices', path: '/devices' },
    { name: 'E-Juices', path: '/e-juices' },
    { name: 'Pod Systems', path: '/pod-systems' },
    { name: 'Disposable Vapes', path: '/disposable-vapes' },
  ];

  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Vape Vault */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="text-2xl font-bold text-primary">
                VV<span className="text-vape-orange">.</span>
              </div>
              <span className="text-lg font-semibold">Vape Vault</span>
            </div>
            <p className="text-muted-foreground mb-4">
              We offer the best vapes in Pakistan and a wide variety of quality Vapes, E-liquids, 
              and Accessories, all manufactured by top companies worldwide. Your trusted vaping partner.
            </p>
            <p className="text-muted-foreground text-sm">
              Premium vaping devices from top global brands with authentic guarantee and fast delivery across Pakistan.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <a 
                  href="#contact" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media & Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <div className="flex space-x-4 mb-4">
              <a 
                href="https://facebook.com/vapevault" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://instagram.com/vapevault" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://wa.me/923001234567" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
            <div className="text-muted-foreground text-sm">
              <p className="mb-2">📞 +92 325 582 2505</p>
              <p className="mb-2">📧 info@vapevault.pk</p>
              <p>📍 H13, Islamabad, Pakistan</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-6 text-center">
          <p className="text-muted-foreground text-sm">
            Copyright © {currentYear} Vape Vault. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;