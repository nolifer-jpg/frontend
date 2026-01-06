import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCalendar, HiOutlineLocationMarker, HiOutlineUserGroup } from 'react-icons/hi';

const Conference = () => {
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
              ET TECH X <span className={hrGreen}>Conference 2025</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-3xl mx-auto">
              Join industry leaders, educators, and innovators in shaping the future of education.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-8 text-gray-300">
              <div className={`flex items-center px-6 py-3 rounded-full ${hrCard} border ${hrBorder}`}>
                <HiOutlineCalendar className={`h-6 w-6 mr-3 ${hrGreen}`} />
                <span className="font-medium">11-13 December 2025</span>
              </div>
              <div className={`flex items-center px-6 py-3 rounded-full ${hrCard} border ${hrBorder}`}>
                <HiOutlineLocationMarker className={`h-6 w-6 mr-3 ${hrGreen}`} />
                <span className="font-medium">HITEX Exhibition Centre, Hyderabad</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Conference Overview */}
      <section className={`py-20 ${hrCard} border-y ${hrBorder} z-10 relative`}>
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-white">
              About the <span className={hrGreen}>Conference</span>
            </h2>
            <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
              <p>
                The ET TECH X Conference is a premier gathering of education technology leaders, innovators, and practitioners. 
                Through our dynamic workshops, conferences, and seminars, attendees gain invaluable insights into the latest 
                trends and developments, driving the advancement of the industry forward.
              </p>
              <div className="p-6 border border-gray-800 rounded bg-[#0e141e] mt-8">
                <p>
                  Our commitment to providing a space for knowledge exchange and networking opportunities has solidified ET TECH X 
                  as the go-to destination for businesses, professionals, and industry leaders alike.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conference Tracks */}
      <section className="py-20 z-10 relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-center text-white">
              Conference <span className={hrGreen}>Tracks</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Keynote Sessions", desc: "Inspiring talks from renowned education leaders and technology innovators" },
                { title: "Panel Discussions", desc: "Interactive discussions on emerging trends in educational technology" },
                { title: "Workshops", desc: "Hands-on sessions with practical takeaways for immediate implementation" },
                { title: "Networking Sessions", desc: "Connect with peers, partners, and potential collaborators" },
                { title: "Innovation Showcase", desc: "See the latest educational technology innovations and solutions" },
                { title: "Awards Ceremony", desc: "Recognizing excellence and innovation in education technology" },
              ].map((track, idx) => (
                <div key={idx} className={`${hrCard} border ${hrBorder} rounded-xl p-8 hover:border-[#00ea64] transition-all duration-300 group hover:shadow-[0_0_20px_rgba(0,234,100,0.1)]`}>
                  <div className="w-14 h-14 rounded bg-[#00ea64]/10 flex items-center justify-center mb-6 group-hover:bg-[#00ea64] transition-colors">
                    <HiOutlineUserGroup className={`h-7 w-7 ${hrGreen} group-hover:text-black transition-colors`} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-[#00ea64] transition-colors">{track.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {track.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who Should Attend */}
      <section className={`py-20 ${hrCard} border-y ${hrBorder} z-10 relative`}>
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center text-white">
              Who Should <span className={hrGreen}>Attend?</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "School Leaders & Administrators", sub: "Principals, Directors, and Decision Makers" },
                { title: "EdTech Companies", sub: "Product Developers and Solution Providers" },
                { title: "Educators & Teachers", sub: "Faculty Members and Training Professionals" },
                { title: "Investors & VCs", sub: "Looking for EdTech Investment Opportunities" },
                { title: "Policy Makers", sub: "Government Officials and Education Regulators" },
                { title: "Startups & Entrepreneurs", sub: "Building the Future of Education" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start bg-[#0e141e] border border-gray-800 p-6 rounded-xl hover:border-[#00ea64] transition-colors duration-300 group">
                  <div className={`bg-[#00ea64]/10 rounded-full p-2 mr-4 mt-1 group-hover:bg-[#00ea64] transition-colors`}>
                    <svg className={`w-5 h-5 ${hrGreen} group-hover:text-black transition-colors`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1 group-hover:text-[#00ea64] transition-colors">{item.title}</h3>
                    <p className="text-gray-400 text-sm">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#0e141e] relative z-10">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-8">
              Register for the <span className={hrGreen}>Conference</span>
            </h2>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              Don't miss this opportunity to be part of India's premier educational technology conference.
            </p>
            
            <div className="flex justify-center">
              <div className="relative group w-full sm:w-auto">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-[#00ea64] via-emerald-500 to-[#00ea64] rounded blur opacity-40 group-hover:opacity-100 transition duration-200"></div>
                  <button className={`relative w-full sm:w-auto ${hrBgGreen} hover:bg-[#00c354] text-black px-10 py-4 rounded-xl font-bold text-base transition-all`}>
                    Register Now
                  </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Conference;