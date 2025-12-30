
import { RESTAURANT_INFO } from '../data';
import { Facebook, Instagram, Twitter, Linkedin, CreditCard } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-emerald-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-yellow-500">{RESTAURANT_INFO.name}</h3>
            <p className="text-gray-400 leading-relaxed">
              Experience the art of culinary excellence in every dish. We bring you flavors that tell a story.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#home" className="hover:text-yellow-500 transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-yellow-500 transition-colors">Menu</a></li>
              <li><a href="#about" className="hover:text-yellow-500 transition-colors">About Us</a></li>
              <li><a href="#reservations" className="hover:text-yellow-500 transition-colors">Reservations</a></li>
              <li><a href="#gallery" className="hover:text-yellow-500 transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-yellow-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-3 text-gray-400">
              <li>{RESTAURANT_INFO.address}</li>
              <li><a href={`tel:${RESTAURANT_INFO.phone}`} className="hover:text-white">{RESTAURANT_INFO.phone}</a></li>
              <li><a href={`mailto:${RESTAURANT_INFO.email}`} className="hover:text-white">{RESTAURANT_INFO.email}</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-gray-400 mb-4 text-sm">Subscribe to get special offers and updates.</p>
            <form className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-emerald-900/50 border border-emerald-800 rounded px-4 py-2 text-white placeholder-emerald-600 focus:outline-none focus:border-yellow-500"
              />
              <button className="bg-yellow-500 text-emerald-950 font-bold py-2 rounded hover:bg-yellow-400 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-emerald-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} {RESTAURANT_INFO.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
          <div className="flex gap-2 text-gray-500">
            <CreditCard size={20} />
            <span className="text-xs self-center">VISA / MC / AMEX</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
