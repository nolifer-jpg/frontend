import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlinePlay } from 'react-icons/hi';

const Glimpse = () => {
  // Brand Colors constants
  const hrGreen = "text-[#00ea64]";
  const hrBgGreen = "bg-[#00ea64]";
  const hrDark = "bg-[#0e141e]";
  const hrCard = "bg-[#1c1e29]";
  const hrBorder = "border-gray-800";

  // Sample data
  const eventHighlights = [
    { id: 1, title: "Opening Ceremony 2024", image: "https://via.placeholder.com/400x300/1c1e29/00ea64?text=Opening+Ceremony" },
    { id: 2, title: "Exhibition Floor", image: "https://via.placeholder.com/400x300/1c1e29/00ea64?text=Exhibition+Floor" },
    { id: 3, title: "Keynote Speakers", image: "https://via.placeholder.com/400x300/1c1e29/00ea64?text=Keynote+Speakers" },
    { id: 4, title: "Networking Sessions", image: "https://via.placeholder.com/400x300/1c1e29/00ea64?text=Networking" },
    { id: 5, title: "Product Demonstrations", image: "https://via.placeholder.com/400x300/1c1e29/00ea64?text=Demonstrations" },
    { id: 6, title: "Awards Ceremony", image: "https://via.placeholder.com/400x300/1c1e29/00ea64?text=Awards" },
    { id: 7, title: "Workshop Sessions", image: "https://via.placeholder.com/400x300/1c1e29/00ea64?text=Workshops" },
    { id: 8, title: "Panel Discussions", image: "https://via.placeholder.com/400x300/1c1e29/00ea64?text=Panel+Discussions" },
    { id: 9, title: "Startup Pitch", image: "https://via.placeholder.com/400x300/1c1e29/00ea64?text=Startup+Pitch" },
    { id: 10, title: "Tech Showcase", image: "https://via.placeholder.com/400x300/1c1e29/00ea64?text=Tech+Showcase" },
    { id: 11, title: "Attendee Engagement", image: "https://via.placeholder.com/400x300/1c1e29/00ea64?text=Engagement" },
    { id: 12, title: "Closing Note", image: "https://via.placeholder.com/400x300/1c1e29/00ea64?text=Closing+Note" },
  ];

  const videoHighlights = [
    { id: 1, title: "ET TECH X 2024 Highlights", thumbnail: "https://via.placeholder.com/600x400/2a2d3a/00ea64?text=2024+Highlights" },
    { id: 2, title: "Testimonials from Exhibitors", thumbnail: "https://via.placeholder.com/600x400/2a2d3a/00ea64?text=Exhibitor+Testimonials" },
    { id: 3, title: "Attendee Experiences", thumbnail: "https://via.placeholder.com/600x400/2a2d3a/00ea64?text=Attendee+Experiences" },
  ];

  return (
    <div className={`min-h-screen ${hrDark} text-white font-sans selection:bg-[#00ea64] selection:text-black pt-20 overflow-x-hidden`}>
      
      <div 
        className="fixed inset-0 pointer-events-none z-0" 
        style={{ 
          // Changed #333 to rgba(255, 255, 255, 0.05) for light lines on dark bg
          backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }}
      >
      </div>

      {/* Hero Section */}
      <section className="relative py-24 z-10">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-8 tracking-tight">
              Event <span className={hrGreen}>Glimpses</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Relive the highlights and memorable moments from ET TECH X.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Video Highlights */}
      <section className={`py-20 ${hrCard} border-y ${hrBorder} z-10 relative`}>
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-center text-white">
              Video <span className={hrGreen}>Highlights</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videoHighlights.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative group cursor-pointer rounded-xl overflow-hidden shadow-lg border ${hrBorder} hover:border-[#00ea64] transition-all duration-300 transform hover:-translate-y-2`}
                >
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-64 object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                    <div className={`bg-[#00ea64]/20 backdrop-blur-sm border border-[#00ea64] rounded-full p-4 transform group-hover:scale-110 transition-transform duration-300`}>
                      <HiOutlinePlay className={`h-8 w-8 ${hrGreen}`} />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-6">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#00ea64] transition-colors">{video.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-20 z-10 relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-center text-white">
              Photo <span className={hrGreen}>Gallery</span>
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {eventHighlights.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className={`relative group cursor-pointer rounded-lg overflow-hidden border ${hrBorder} hover:border-[#00ea64] transition-all duration-300`}
                >
                  <img 
                    src={photo.image} 
                    alt={photo.title}
                    className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500 opacity-70 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-4 w-full bg-black/60 backdrop-blur-sm border-t border-gray-800">
                      <h3 className="text-white group-hover:text-[#00ea64] transition-colors font-semibold text-sm">{photo.title}</h3>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* View More Button */}
            <div className="mt-16 text-center">
                <div className="relative group inline-block">
                    <div className="absolute -inset-0.5 bg-[#00ea64] rounded blur opacity-20 group-hover:opacity-60 transition duration-200"></div>
                    <button className={`relative px-8 py-4 ${hrDark} border border-gray-600 text-white font-medium rounded-xl hover:border-[#00ea64] transition-all duration-200`}>
                        View Full Gallery
                    </button>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Statistics from Previous Year */}
      <section className={`py-20 ${hrCard} border-y ${hrBorder} z-10 relative`}>
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-center text-white">
              ET TECH X 2024 by <span className={hrGreen}>Numbers</span>
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { count: "25K+", label: "Attendees", sub: "From across India" },
                { count: "1000+", label: "Exhibitors", sub: "Leading brands" },
                { count: "45+", label: "Cities", sub: "Nationwide reach" },
                { count: "200+", label: "Media", sub: "Global coverage" },
              ].map((stat, idx) => (
                <motion.div 
                    key={idx}
                    className="text-center group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 * idx }}
                >
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 bg-[#00ea64]/10 border border-[#00ea64]/30 group-hover:border-[#00ea64] transition-colors`}>
                        <span className={`text-2xl sm:text-3xl font-bold ${hrGreen}`}>{stat.count}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{stat.label}</h3>
                    <p className="text-sm text-gray-400">{stat.sub}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials from Previous Events */}
      <section className="py-20 z-10 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center text-white">
              What Attendees <span className={hrGreen}>Say</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: "Suresh Patel", role: "School Principal", initials: "SP", text: "ET TECH X provided an excellent platform for networking and discovering innovative educational solutions. Highly recommended!" },
                { name: "Priya Krishnan", role: "EdTech Founder", initials: "PK", text: "The quality of exhibitors and the insights from speakers made this event invaluable for our EdTech business." },
                { name: "Rajesh Verma", role: "University Dean", initials: "RV", text: "A fantastic opportunity to see the latest innovations in educational technology all under one roof." }
              ].map((item, idx) => (
                <motion.div 
                    key={idx}
                    className={`${hrCard} border ${hrBorder} rounded-xl p-6 hover:border-[#00ea64] transition-all duration-300 group`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 * idx }}
                >
                    <div className={`${hrGreen} text-4xl mb-4 font-serif`}>"</div>
                    <p className="text-gray-400 mb-6 leading-relaxed">
                        {item.text}
                    </p>
                    <div className="flex items-center pt-4 border-t border-gray-800">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-3 bg-[#00ea64]/10 text-[#00ea64] border border-gray-700`}>
                            <span className="font-bold">{item.initials}</span>
                        </div>
                        <div>
                            <h4 className="font-semibold text-white group-hover:text-[#00ea64] transition-colors">{item.name}</h4>
                            <p className="text-sm text-gray-500">{item.role}</p>
                        </div>
                    </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA for Next Event */}
      <section className="py-24 bg-[#0e141e] relative border-t border-gray-800 z-10">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-8">
              Be Part of <span className={hrGreen}>ET TECH X 2025</span>
            </h2>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              Don't miss the next edition. Register now to experience it yourself!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <div className="relative group w-full sm:w-auto">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-[#00ea64] via-emerald-500 to-[#00ea64] rounded blur opacity-40 group-hover:opacity-100 transition duration-200"></div>
                  <button className={`relative w-full sm:w-auto px-8 py-4 ${hrBgGreen} text-black font-bold text-base rounded-xl hover:bg-[#00c354] transition-all duration-200`}>
                    Register Now
                  </button>
              </div>
              <button className="px-8 py-4 bg-transparent border border-gray-600 text-white font-medium text-base rounded-xl hover:border-[#00ea64] hover:text-[#00ea64] transition-all duration-200">
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Glimpse;