import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  HiOutlineLightningBolt,
  HiOutlineAcademicCap,
  HiOutlineUserGroup,
  HiOutlineTrendingUp,
  HiOutlinePresentationChartLine,
  HiOutlineSparkles
} from 'react-icons/hi';

const Home = () => {
    // Brand Colors constants
    const hrGreen = "text-[#00ea64]";
    const hrBgGreen = "bg-[#00ea64]";
    const hrDark = "bg-[#0e141e]";
    const hrCard = "bg-[#1c1e29]";
    const hrBorder = "border-gray-800";

    const [isVisible, setIsVisible] = useState(false);
    
    useEffect(() => {
      setIsVisible(true);
    }, []);
  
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

        {/* Hero Section - Lifted & Styled to Match Image */}
        <section className="relative min-h-[85vh] flex items-center justify-center py-10 z-10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {/* Date Badge */}
              <div className="inline-block mb-8">
                <span className="px-6 py-2 rounded-full border border-[#00ea64]/20 bg-[#00ea64]/10 text-[#00ea64] font-medium tracking-wide text-sm sm:text-base">
                  11 - 12 - 13 December 2025
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-2 tracking-tight leading-[1.1]">
                Discover India's Leading <br className="hidden md:block" />
                Summit
              </h1>
              
              {/* Green Sub-headline */}
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#00ea64] mb-8 tracking-tight leading-[1.1]">
                on Educational Equipment & Solutions
              </h2>

              {/* Location */}
              <p className="text-xl sm:text-2xl text-white font-medium mb-6">
                HITEX Exhibition Centre, Hyderabad
              </p>

              {/* Description */}
              <p className="text-gray-400 text-lg max-w-3xl mx-auto mb-10 leading-relaxed">
                This is where Business meets Innovation - Connecting StartUps, Educational and 
                Technology Leaders, Corporations and Investors
              </p>
              
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
                
                {/* Visitor Registration (Green Glow) */}
                <div className="relative group w-full sm:w-auto">
                    <div className="absolute -inset-1 bg-[#00ea64] rounded-lg blur opacity-30 group-hover:opacity-60 transition duration-200"></div>
                    <Link 
                    to="/visitor-registration"
                    className="relative block w-full sm:w-auto px-8 py-4 bg-[#00ea64] text-black font-bold rounded-lg hover:bg-[#00c354] transition-all text-center"
                    >
                    Visitor Registration
                    </Link>
                </div>

                {/* Book A Stall */}
                <Link 
                  to="/book-stall"
                  className="w-full sm:w-auto px-8 py-4 bg-transparent border border-gray-700 text-white font-medium rounded-lg hover:border-[#00ea64] hover:text-[#00ea64] transition-all text-center"
                >
                  Book A Stall
                </Link>

                {/* School Nomination */}
                <Link 
                  to="/school-nomination"
                  className="w-full sm:w-auto px-8 py-4 bg-transparent border border-gray-700 text-white font-medium rounded-lg hover:border-[#00ea64] hover:text-[#00ea64] transition-all text-center"
                >
                  School Nomination
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className={`py-24 ${hrCard} border-y ${hrBorder} z-10 relative`}>
          <div className="container mx-auto px-6 sm:px-8 lg:px-12">
            <div className="max-w-3xl mx-auto text-center mb-20">
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">Our <span className={hrGreen}>Statistics</span></h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                ET TECH X stands as the premier hub for educational innovation, boasting an expansive network of over 8,000 trade professionals.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12">
              {[
                { val: "25000+", label: "Attendees" },
                { val: "45+", label: "Participant Cities" },
                { val: "3500+", label: "Academicians" },
                { val: "1000+", label: "Exhibitors" },
                { val: "1800+", label: "Brands" }
              ].map((item, idx) => (
                <motion.div 
                    key={idx}
                    className="text-center group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 * idx }}
                >
                    <div className={`text-4xl md:text-5xl font-bold ${hrGreen} mb-3 group-hover:scale-110 transition-transform duration-300`}>{item.val}</div>
                    <div className="text-xs uppercase tracking-widest text-gray-500 font-bold">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Event Highlights Section */}
        <section className="py-24 z-10 relative">
          <div className="container mx-auto px-6 sm:px-8 lg:px-12">
            <div className="max-w-3xl mx-auto text-center mb-20">
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">Building the <span className={hrGreen}>Future</span> of Education</h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                Join us for an unforgettable experience with cutting-edge innovations, networking opportunities, and business connections.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Feature Card 1 */}
              <motion.div 
                className={`${hrCard} border ${hrBorder} rounded-2xl p-10 hover:border-[#00ea64] transition-all duration-300 group`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className={`w-14 h-14 rounded-xl bg-[#00ea64]/10 flex items-center justify-center mb-6 group-hover:bg-[#00ea64] transition-colors`}>
                  <HiOutlineLightningBolt className={`h-7 w-7 ${hrGreen} group-hover:text-black transition-colors`} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-white group-hover:text-[#00ea64] transition-colors">LEAD THE FUTURE</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  Plunge into the latest tech trends, test the newest in AI, cyber security, metaverse and more. Meet the world's leading hardware and software developers.
                </p>
              </motion.div>

              {/* Feature Card 2 */}
              <motion.div 
                className={`${hrCard} border ${hrBorder} rounded-2xl p-10 hover:border-[#00ea64] transition-all duration-300 group`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className={`w-14 h-14 rounded-xl bg-[#00ea64]/10 flex items-center justify-center mb-6 group-hover:bg-[#00ea64] transition-colors`}>
                  <HiOutlineSparkles className={`h-7 w-7 ${hrGreen} group-hover:text-black transition-colors`} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-white group-hover:text-[#00ea64] transition-colors">STARTUP PARADISE</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  Meet 50+ startups (from early-stage to unicorns) and 500+ Investors (from VC's, Investment Funds and Angels).
                </p>
              </motion.div>

              {/* Feature Card 3 */}
              <motion.div 
                className={`${hrCard} border ${hrBorder} rounded-2xl p-10 hover:border-[#00ea64] transition-all duration-300 group`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className={`w-14 h-14 rounded-xl bg-[#00ea64]/10 flex items-center justify-center mb-6 group-hover:bg-[#00ea64] transition-colors`}>
                  <HiOutlineTrendingUp className={`h-7 w-7 ${hrGreen} group-hover:text-black transition-colors`} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-white group-hover:text-[#00ea64] transition-colors">GET BUSINESS DONE</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  Network with the trailblazers and game-changers leading the future of technology. Get inspired, share ideas, and meet your next business partner.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Get Involved Section */}
        <section className={`py-24 ${hrCard} border-y ${hrBorder} z-10 relative`}>
          <div className="container mx-auto px-6 sm:px-8 lg:px-12">
            <div className="max-w-3xl mx-auto text-center mb-20">
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">Get <span className={hrGreen}>Involved</span></h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                Multiple ways to participate and showcase your innovations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <motion.div 
                className={`bg-[#0e141e] border ${hrBorder} rounded-2xl p-10 hover:border-[#00ea64] transition-all duration-300 group`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-[#00ea64] transition-colors">EXHIBIT AT ET TECH X 2025</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  Showcase, digitally or in-person, your innovations, solutions and open innovation initiatives. Sponsor and add your brand to an incredible zone.
                </p>
                <Link 
                  to="/why-exhibit"
                  className={`inline-block px-6 py-3 border border-[#00ea64] text-[#00ea64] hover:bg-[#00ea64] hover:text-black font-medium rounded-xl transition-all duration-200`}
                >
                  Learn More
                </Link>
              </motion.div>

              <motion.div 
                className={`bg-[#0e141e] border ${hrBorder} rounded-2xl p-10 hover:border-[#00ea64] transition-all duration-300 group`}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-[#00ea64] transition-colors">Partner at ET TECH X 2025</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  Each year 200+ journalists, representing over 15 nationalities, attend ET TECH X Expo to share news of top-level speakers and immersive innovations.
                </p>
                <Link 
                  to="/contact"
                  className={`inline-block px-6 py-3 border border-[#00ea64] text-[#00ea64] hover:bg-[#00ea64] hover:text-black font-medium rounded-xl transition-all duration-200`}
                >
                  Partner With Us
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Event Categories */}
        <section className="py-24 z-10 relative">
          <div className="container mx-auto px-6 sm:px-8 lg:px-12">
            <div className="max-w-3xl mx-auto text-center mb-20">
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">Event <span className={hrGreen}>Categories</span></h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                Multiple tracks designed for different stakeholders
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                { title: "Conference", icon: HiOutlinePresentationChartLine, desc: "Join industry leaders in thought-provoking discussions", link: "/conference" },
                { title: "Workshops", icon: HiOutlineUserGroup, desc: "Hands-on learning experiences with experts", link: "/workshops" },
                { title: "Exhibition", icon: HiOutlineAcademicCap, desc: "Explore cutting-edge educational solutions", link: "/exhibition" },
                { title: "Awards", icon: HiOutlineSparkles, desc: "Recognizing excellence in education technology", link: "/awards" },
                { title: "Speakers", icon: HiOutlineUserGroup, desc: "Learn from renowned education leaders", link: "/speakers" },
                { title: "Visitors/Delegates", icon: HiOutlineAcademicCap, desc: "Register as a visitor or delegate", link: "/delegates" }
              ].map((item, idx) => (
                <Link 
                    key={idx} 
                    to={item.link} 
                    className={`${hrCard} border ${hrBorder} rounded-2xl p-8 hover:border-[#00ea64] transition-all duration-300 group`}
                >
                    <div className="flex items-center mb-4">
                    <item.icon className={`h-7 w-7 text-white mr-3 group-hover:text-[#00ea64] transition-colors`} />
                    <h3 className="text-xl font-bold text-white group-hover:text-[#00ea64] transition-colors">{item.title}</h3>
                    </div>
                    <p className="text-gray-400 leading-relaxed text-sm">{item.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={`py-24 ${hrDark} relative border-t ${hrBorder} z-10`}>
          <div className="container mx-auto px-6 sm:px-8 lg:px-12">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                Ready to Join <span className={hrGreen}>ET TECH X 2025?</span>
              </h2>
              <p className="text-xl text-gray-400 mb-10 leading-relaxed">
                Be part of India's premier educational technology expo. Connect with 25,000+ attendees, 1000+ exhibitors, and industry leaders.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <div className="relative group w-full sm:w-auto">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-[#00ea64] via-emerald-500 to-[#00ea64] rounded-lg blur opacity-40 group-hover:opacity-100 transition duration-200"></div>
                    <Link 
                    to="/visitor-registration"
                    className={`relative block w-full sm:w-auto px-8 py-4 ${hrBgGreen} text-black font-bold text-base rounded-lg hover:bg-[#00c354] transition-all duration-200`}
                    >
                    Register as Visitor
                    </Link>
                </div>
                <Link 
                  to="/book-stall"
                  className="px-8 py-4 rounded-lg bg-transparent border border-gray-600 text-white font-medium text-base hover:border-[#00ea64] hover:text-[#00ea64] transition-all duration-200"
                >
                  Book Your Stall
                </Link>
              </div>
              <div className="mt-12 text-gray-500">
                <p className="text-base font-medium mb-2">For inquiries:</p>
                <p className="text-lg">
                  <a href="tel:+919346407359" className="hover:text-[#00ea64] transition-colors">+91-9346407359</a>
                  <span className="mx-2 text-gray-700">|</span>
                  <a href="mailto:ettechx@ettechx.com" className="hover:text-[#00ea64] transition-colors">ettechx@ettechx.com</a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  };
  
  export default Home;