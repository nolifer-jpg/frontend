import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineUsers, HiOutlineTrendingUp, HiOutlineGlobeAlt, HiOutlinePresentationChartLine } from 'react-icons/hi';

const WhyExhibit = () => {
  // Brand Colors constants
  const hrGreen = "text-[#00ea64]";
  const hrBgGreen = "bg-[#00ea64]";
  const hrDark = "bg-[#0e141e]";
  const hrCard = "bg-[#1c1e29]";
  const hrBorder = "border-gray-800";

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
              Why Exhibit at <span className={hrGreen}>ET TECH X?</span>
            </h1>
            <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
              <p>
                ET TECH X stands at the forefront of educational innovation, offering a unique opportunity for exhibitors 
                to showcase their cutting-edge solutions and services to a diverse audience passionate about shaping the 
                future of learning. By exhibiting at ET TECH X, you'll join the brightest minds and most innovative 
                companies in the field.
              </p>
              <p className="text-lg leading-relaxed text-gray-300">
                Whether you're a product and service provider, director, CEO, HR professional, or educator, our event 
                offers a prime opportunity to stay ahead of the curve in the rapidly evolving education and training 
                technologies sector.
              </p>
              <p className="text-lg leading-relaxed text-gray-400">
                With hands-on demonstrations, insightful panel discussions, and networking opportunities with industry 
                leaders, exhibitors can showcase their products and services to a highly engaged audience seeking 
                innovative solutions to enhance learning outcomes.
              </p>
              <p className="text-lg font-semibold text-white">
                Join us on our mission to unlock the full potential of every learner. Exhibit at ET TECH X and be part 
                of shaping the future of learning, one breakthrough at a time. 
                Welcome to <span className={hrGreen}>ET TECH X</span>, welcome to the future of education.
              </p>
            </div>
            <div className="mt-10">
              <div className="relative group inline-block">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#00ea64] via-emerald-500 to-[#00ea64] rounded blur opacity-40 group-hover:opacity-100 transition duration-200"></div>
                <Link 
                  to="/contact"
                  className={`relative inline-block px-8 py-4 ${hrBgGreen} hover:bg-[#00c354] text-black font-bold text-base rounded-xl transition-all duration-200`}
                >
                  Book Your Stall
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className={`py-20 ${hrCard} border-y ${hrBorder} z-10 relative`}>
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-bold mb-16 text-center text-white">
              Unparalleled Opportunities for <span className={hrGreen}>Exhibitors</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Card 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className={`bg-[#0e141e] border ${hrBorder} rounded-2xl p-10 hover:border-[#00ea64] transition-all duration-300 group`}
              >
                <div className={`w-14 h-14 rounded-xl bg-[#00ea64]/10 flex items-center justify-center mb-6 group-hover:bg-[#00ea64] transition-colors`}>
                  <HiOutlineUsers className={`h-7 w-7 ${hrGreen} group-hover:text-black transition-colors`} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-[#00ea64] transition-colors">
                  Massive Audience Reach
                </h3>
                <p className="text-gray-400 mb-6">
                  Connect directly with over 25,000 attendees including:
                </p>
                <ul className="space-y-3">
                  {[
                    "3,500+ academicians and educators",
                    "School administrators and decision-makers",
                    "EdTech entrepreneurs and innovators",
                    "Government officials and policy makers"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <svg className={`w-5 h-5 ${hrGreen} mr-3 mt-0.5 flex-shrink-0`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-400">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className={`bg-[#0e141e] border ${hrBorder} rounded-2xl p-10 hover:border-[#00ea64] transition-all duration-300 group`}
              >
                <div className={`w-14 h-14 rounded-xl bg-[#00ea64]/10 flex items-center justify-center mb-6 group-hover:bg-[#00ea64] transition-colors`}>
                  <HiOutlineTrendingUp className={`h-7 w-7 ${hrGreen} group-hover:text-black transition-colors`} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-[#00ea64] transition-colors">
                  Brand Visibility & Recognition
                </h3>
                <p className="text-gray-400 mb-6">
                  Maximize your brand exposure through:
                </p>
                <ul className="space-y-3">
                  {[
                    "Prime exhibition space at HITEX Centre",
                    "Listing in official show directory",
                    "Digital and social media promotion",
                    "Pre-event and post-event marketing"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <svg className={`w-5 h-5 ${hrGreen} mr-3 mt-0.5 flex-shrink-0`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-400">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Card 3 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className={`bg-[#0e141e] border ${hrBorder} rounded-2xl p-10 hover:border-[#00ea64] transition-all duration-300 group`}
              >
                <div className={`w-14 h-14 rounded-xl bg-[#00ea64]/10 flex items-center justify-center mb-6 group-hover:bg-[#00ea64] transition-colors`}>
                  <HiOutlineGlobeAlt className={`h-7 w-7 ${hrGreen} group-hover:text-black transition-colors`} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-[#00ea64] transition-colors">
                  Media & International Exposure
                </h3>
                <p className="text-gray-400 mb-6">
                  Gain unprecedented media coverage:
                </p>
                <ul className="space-y-3">
                  {[
                    "200+ journalists from 15+ nationalities",
                    "National and international press coverage",
                    "Featured in post-show reports",
                    "Industry publication features"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <svg className={`w-5 h-5 ${hrGreen} mr-3 mt-0.5 flex-shrink-0`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-400">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Card 4 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className={`bg-[#0e141e] border ${hrBorder} rounded-2xl p-10 hover:border-[#00ea64] transition-all duration-300 group`}
              >
                <div className={`w-14 h-14 rounded-xl bg-[#00ea64]/10 flex items-center justify-center mb-6 group-hover:bg-[#00ea64] transition-colors`}>
                  <HiOutlinePresentationChartLine className={`h-7 w-7 ${hrGreen} group-hover:text-black transition-colors`} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-[#00ea64] transition-colors">
                  Business Growth & Partnerships
                </h3>
                <p className="text-gray-400 mb-6">
                  Generate quality leads and partnerships:
                </p>
                <ul className="space-y-3">
                  {[
                    "Direct access to qualified buyers",
                    "Networking with 500+ investors and VCs",
                    "Partnership opportunities with exhibitors",
                    "Distribution and dealer connections"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <svg className={`w-5 h-5 ${hrGreen} mr-3 mt-0.5 flex-shrink-0`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-400">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Exhibitor's Profile */}
      <section className="py-20 z-10 relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
                Exhibitor's <span className={hrGreen}>Profile</span>
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                Diverse range of educational solutions and services
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {[
                { name: "Art & Crafts", icon: "🎨" },
                { name: "Music", icon: "🎵" },
                { name: "Uniforms", icon: "👔" },
                { name: "STEAM", icon: "🔬" },
                { name: "Language Learning", icon: "🗣️" },
                { name: "Design and Stationary", icon: "✏️" },
                { name: "Certification & Licensing", icon: "📜" },
                { name: "Security & Safety Devices", icon: "🔒" },
                { name: "Educational Tour Organizer", icon: "🚌" },
                { name: "Furniture / Design Solutions", icon: "🪑" },
                { name: "Artificial Intelligence & IOT", icon: "🤖" },
                { name: "Sports, Fitness and Wellbeing", icon: "⚽" },
                { name: "Books / Magazines / Publishers", icon: "📚" },
                { name: "EdTech – Coding, Digital, AR – VR", icon: "💻" },
                { name: "Associations / Government Bodies", icon: "🏛️" },
                { name: "Educational Toys & Games", icon: "🎮" },
                { name: "Hardware – 3D Printers, AV", icon: "🖨️" },
                { name: "Educational Lab Equipments", icon: "🧪" },
                { name: "Vocational Equipment", icon: "🔧" },
                { name: "Interactive Boards / Panels", icon: "📱" },
                { name: "Didactics System & Pneumatics", icon: "⚙️" },
                { name: "Educational Loan & Finance", icon: "💰" },
                { name: "Online / e-Learning Resources", icon: "🌐" },
                { name: "School Management Tools", icon: "📊" }
              ].map((category, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.02 }}
                  className={`${hrCard} border ${hrBorder} rounded-xl p-6 hover:border-[#00ea64] transition-all duration-200 group`}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="text-4xl mb-3 grayscale group-hover:grayscale-0 transition-all duration-300">
                      {category.icon}
                    </div>
                    <h3 className="text-sm font-semibold text-gray-300 group-hover:text-white leading-tight">
                      {category.name}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Exhibition Options */}
      <section className={`py-20 ${hrCard} border-y ${hrBorder} z-10 relative`}>
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-center text-white">
              Multiple Ways to <span className={hrGreen}>Exhibit</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className={`bg-[#0e141e] border ${hrBorder} rounded-2xl p-10 hover:border-[#00ea64] transition-all duration-200`}>
                <h3 className="text-2xl font-bold mb-4 text-white">Physical Exhibition</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Set up your booth at HITEX Exhibition Centre with:
                </p>
                <ul className="space-y-3">
                  {["Customizable booth sizes", "Premium and standard locations", "Setup and infrastructure support", "Product demonstration spaces"].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className={`${hrGreen} mr-3 font-bold`}>•</span>
                      <span className="text-gray-400">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`bg-[#0e141e] border ${hrBorder} rounded-2xl p-10 hover:border-[#00ea64] transition-all duration-200`}>
                <h3 className="text-2xl font-bold mb-4 text-white">Digital/Virtual Exhibition</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Showcase your solutions digitally with:
                </p>
                <ul className="space-y-3">
                   {["Virtual booth presence", "Online product catalogs", "Video demonstrations", "Live chat with attendees"].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className={`${hrGreen} mr-3 font-bold`}>•</span>
                      <span className="text-gray-400">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`bg-[#0e141e] border ${hrBorder} rounded-2xl p-10 hover:border-[#00ea64] transition-all duration-200 md:col-span-2`}>
                <h3 className="text-2xl font-bold mb-4 text-white">Sponsorship Opportunities</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  Maximize your brand visibility through strategic sponsorships:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className={`border ${hrBorder} rounded-xl p-6 bg-[#1c1e29] hover:border-[#00ea64] transition-all duration-200`}>
                    <h4 className="font-bold text-white mb-2">Gold Partner</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">Premium branding and booth placement</p>
                  </div>
                  <div className={`border ${hrBorder} rounded-xl p-6 bg-[#1c1e29] hover:border-[#00ea64] transition-all duration-200`}>
                    <h4 className="font-bold text-white mb-2">Silver Partner</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">Enhanced visibility and recognition</p>
                  </div>
                  <div className={`border ${hrBorder} rounded-xl p-6 bg-[#1c1e29] hover:border-[#00ea64] transition-all duration-200`}>
                    <h4 className="font-bold text-white mb-2">Zone Sponsor</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">Exclusive zone branding rights</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#0e141e] relative border-t border-gray-800 z-10">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-8">
              Ready to Showcase Your <span className={hrGreen}>Solutions?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              Book your stall today and be part of India's premier educational technology expo.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <div className="relative group w-full sm:w-auto">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-[#00ea64] via-emerald-500 to-[#00ea64] rounded blur opacity-40 group-hover:opacity-100 transition duration-200"></div>
                  <Link 
                    to="/contact"
                    className={`relative block w-full sm:w-auto px-8 py-4 ${hrBgGreen} hover:bg-[#00c354] text-black font-bold text-base rounded-xl transition-all duration-200`}
                  >
                    Book Your Stall
                  </Link>
              </div>
              <a 
                href="tel:+919346407359"
                className="px-8 py-4 bg-transparent border border-gray-600 text-white font-medium text-base rounded-xl hover:border-[#00ea64] hover:text-[#00ea64] transition-all duration-200"
              >
                Call +91-9346407359
              </a>
            </div>
            <div className="mt-10 text-gray-500">
              <p className="text-base">
                Email: <a href="mailto:sachin@ettechx.com" className="hover:text-[#00ea64] font-medium transition-colors">sachin@ettechx.com</a>
                <span className="mx-2 text-gray-700">|</span>
                <a href="mailto:pallav@ettechx.com" className="hover:text-[#00ea64] font-medium transition-colors">pallav@ettechx.com</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyExhibit;