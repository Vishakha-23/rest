
import { ArrowRight, Calendar } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1920")',
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-yellow-400 font-medium tracking-wider mb-4 uppercase text-sm md:text-base">
            Welcome to {RESTAURANT_INFO.name}
          </h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
            {RESTAURANT_INFO.tagline}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
            Experience the perfect blend of traditional flavors and modern culinary artistry in the heart of the city.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="#menu" 
              className="px-8 py-3 bg-yellow-500 text-emerald-950 font-semibold rounded-md hover:bg-yellow-400 transition-colors flex items-center gap-2 group"
            >
              View Menu
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#reservations" 
              className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-md hover:bg-white hover:text-emerald-900 transition-colors flex items-center gap-2"
            >
              Book a Table
              <Calendar size={20} />
            </a>
          </div>
        </motion.div>

        {/* Operating Hours Overlay */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="hidden md:block absolute bottom-10 left-10 text-left bg-black/30 backdrop-blur-sm p-6 rounded-lg border border-white/10"
        >
          <p className="text-yellow-400 font-serif mb-2 text-lg">Opening Hours</p>
          <div className="text-sm text-gray-300 space-y-1">
            {RESTAURANT_INFO.hours.map((schedule, idx) => (
              <div key={idx} className="flex justify-between gap-8">
                <span>{schedule.day}</span>
                <span>{schedule.time}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
