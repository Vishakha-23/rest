
import { useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data';
import { useCart } from '../context/CartContext';
import { Leaf, Flame, WheatOff, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0]);
  const [dietaryFilter, setDietaryFilter] = useState<string | null>(null);
  const { addToCart } = useCart();

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = item.category === activeCategory;
    const matchesDietary = dietaryFilter ? item.dietary.includes(dietaryFilter) : true;
    return matchesCategory && matchesDietary;
  });

  const getDietaryIcon = (type: string) => {
    switch (type) {
      case 'Vegetarian':
      case 'Vegan':
        return <Leaf size={16} className="text-green-500" />;
      case 'Spicy':
        return <Flame size={16} className="text-red-500" />;
      case 'Gluten-Free':
        return <WheatOff size={16} className="text-amber-500" />;
      default:
        return null;
    }
  };

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-yellow-600 font-medium tracking-wider uppercase text-sm">Discover</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-950 mt-2">
            Our Menu
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Explore our curated selection of dishes, crafted with passion and precision.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setDietaryFilter(null); // Reset filter when changing category
              }}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'bg-emerald-900 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Dietary Filters */}
        <div className="flex justify-center gap-6 mb-12 text-sm">
          <button 
            onClick={() => setDietaryFilter(dietaryFilter === 'Vegetarian' ? null : 'Vegetarian')}
            className={`flex items-center gap-2 ${dietaryFilter === 'Vegetarian' ? 'text-green-600 font-bold' : 'text-gray-500 hover:text-green-600'}`}
          >
            <Leaf size={16} /> Vegetarian
          </button>
          <button 
            onClick={() => setDietaryFilter(dietaryFilter === 'Gluten-Free' ? null : 'Gluten-Free')}
            className={`flex items-center gap-2 ${dietaryFilter === 'Gluten-Free' ? 'text-amber-600 font-bold' : 'text-gray-500 hover:text-amber-600'}`}
          >
            <WheatOff size={16} /> Gluten-Free
          </button>
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow border border-gray-100 group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    {item.dietary.map((diet) => (
                      <div key={diet} className="bg-white/90 backdrop-blur-sm p-1.5 rounded-full shadow-sm" title={diet}>
                        {getDietaryIcon(diet)}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-serif font-bold text-gray-900">{item.name}</h3>
                    <span className="text-emerald-700 font-bold text-lg">${item.price}</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-6 line-clamp-2">{item.description}</p>
                  
                  <button
                    onClick={() => addToCart({ ...item, quantity: 1 })}
                    className="w-full py-3 bg-gray-50 text-emerald-900 font-medium rounded-lg hover:bg-emerald-900 hover:text-white transition-all flex items-center justify-center gap-2 group-hover:bg-emerald-900 group-hover:text-white"
                  >
                    <Plus size={18} />
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No items found with the selected filters.
          </div>
        )}
      </div>
    </section>
  );
};

export default Menu;
