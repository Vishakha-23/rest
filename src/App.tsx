import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Reservations from './components/Reservations';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cart from './components/Cart';
import { CartProvider } from './context/CartContext';
import { ArrowUp, MessageCircle } from 'lucide-react';

export function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 2000);

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="h-screen w-full bg-emerald-950 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <h2 className="text-yellow-500 font-serif text-xl animate-pulse">Savor & Sage</h2>
        </div>
      </div>
    );
  }

  return (
    <CartProvider>
      <div className="font-sans text-gray-900 bg-white">
        <Navbar />
        <Cart />
        
        <main>
          <Hero />
          <About />
          <Menu />
          <Reservations />
          <Gallery />
          <Testimonials />
          <Contact />
        </main>

        <Footer />

        {/* Back to Top Button */}
        <button
          onClick={scrollToTop}
          className={`fixed bottom-8 right-8 z-40 p-3 bg-emerald-900 text-white rounded-full shadow-lg hover:bg-emerald-800 transition-all duration-300 transform ${
            showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}
        >
          <ArrowUp size={24} />
        </button>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/1234567890"
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-24 right-8 z-40 p-3 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 hover:scale-110"
        >
          <MessageCircle size={24} />
        </a>
      </div>
    </CartProvider>
  );
}