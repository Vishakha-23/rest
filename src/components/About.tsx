
import { TEAM } from '../data';
import { motion } from 'framer-motion';

const About = () => {
  const chef = TEAM.find(member => member.role === "Executive Chef") || TEAM[0];

  return (
    <section id="about" className="py-20 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute top-0 -left-4 w-72 h-72 bg-emerald-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?auto=format&fit=crop&q=80&w=800" 
                alt="Restaurant Interior" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-lg shadow-xl max-w-xs hidden md:block">
              <div className="flex items-center gap-4">
                <img 
                  src={chef.image} 
                  alt={chef.name} 
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-serif font-bold text-lg text-emerald-900">{chef.name}</h4>
                  <p className="text-sm text-yellow-600 font-medium">{chef.role}</p>
                </div>
              </div>
              <p className="mt-4 text-gray-600 text-sm italic">"{chef.bio}"</p>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-yellow-600 font-medium tracking-wider uppercase text-sm">About Us</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-950">
              Cooking Since 1995
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Founded on a passion for authentic flavors and sustainable sourcing, Savor & Sage has been a cornerstone of the culinary community for nearly three decades. We believe that great food starts with great ingredients, which is why we partner with local farmers and artisans.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our mission is simple: to create memorable dining experiences that honor tradition while embracing innovation. Whether you're here for a casual lunch or a celebratory dinner, we invite you to savor every moment.
            </p>
            
            <div className="pt-6">
              <button className="px-8 py-3 bg-emerald-900 text-white font-semibold rounded-md hover:bg-emerald-800 transition-colors">
                Meet Our Team
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200 mt-8">
              <div className="text-center">
                <span className="block text-3xl font-serif font-bold text-yellow-600">25+</span>
                <span className="text-sm text-gray-500">Years of Service</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl font-serif font-bold text-yellow-600">50+</span>
                <span className="text-sm text-gray-500">Expert Chefs</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl font-serif font-bold text-yellow-600">150+</span>
                <span className="text-sm text-gray-500">Daily Dishes</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
