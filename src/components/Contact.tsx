
import { RESTAURANT_INFO } from '../data';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-yellow-600 font-medium tracking-wider uppercase text-sm">Get in Touch</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-950 mt-2">
            Contact Us
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex items-start gap-4">
              <div className="bg-emerald-100 p-3 rounded-full text-emerald-800">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg text-gray-900 mb-1">Location</h4>
                <p className="text-gray-600">{RESTAURANT_INFO.address}</p>
                <a 
                  href={`https://maps.google.com/?q=${encodeURIComponent(RESTAURANT_INFO.address)}`} 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-emerald-600 text-sm font-medium mt-2 inline-block hover:underline"
                >
                  Get Directions
                </a>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex items-start gap-4">
              <div className="bg-emerald-100 p-3 rounded-full text-emerald-800">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg text-gray-900 mb-1">Phone</h4>
                <p className="text-gray-600">Mon-Fri from 9am to 6pm</p>
                <a href={`tel:${RESTAURANT_INFO.phone}`} className="text-emerald-600 font-medium block mt-1 hover:underline">
                  {RESTAURANT_INFO.phone}
                </a>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex items-start gap-4">
              <div className="bg-emerald-100 p-3 rounded-full text-emerald-800">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg text-gray-900 mb-1">Email</h4>
                <p className="text-gray-600">For general inquiries</p>
                <a href={`mailto:${RESTAURANT_INFO.email}`} className="text-emerald-600 font-medium block mt-1 hover:underline">
                  {RESTAURANT_INFO.email}
                </a>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
               <div className="flex items-center gap-3 mb-4">
                  <div className="bg-emerald-100 p-2 rounded-full text-emerald-800">
                    <Clock size={20} />
                  </div>
                  <h4 className="font-bold text-lg text-gray-900">Opening Hours</h4>
               </div>
               <div className="space-y-2">
                 {RESTAURANT_INFO.hours.map((h, i) => (
                   <div key={i} className="flex justify-between text-sm">
                     <span className="text-gray-500">{h.day}</span>
                     <span className="font-medium text-gray-900">{h.time}</span>
                   </div>
                 ))}
               </div>
            </div>
          </div>

          {/* Map & Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Google Maps Embed (Placeholder) */}
            <div className="w-full h-64 bg-gray-200 rounded-xl overflow-hidden shadow-md relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.639290621062!2d-122.08374688469227!3d37.42199997982461!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fba02425dad8f%3A0x6c296c66619367e0!2sGoogleplex!5e0!3m2!1sen!2sus!4v1614141639891!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="Google Maps"
              ></iframe>
            </div>

            <form className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Send us a Message</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"></textarea>
              </div>
              <button className="px-6 py-3 bg-emerald-900 text-white font-semibold rounded-md hover:bg-emerald-800 transition-colors flex items-center gap-2">
                Send Message
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
