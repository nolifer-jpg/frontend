import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineLightningBolt, HiOutlineUserGroup, HiOutlineTrendingUp, HiOutlineAcademicCap } from 'react-icons/hi';

const WhyVisit = () => {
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
              Why Visit <span className={hrGreen}>ET TECH X?</span>
            </h1>
            <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
              <p>
                ET TECH X offers a unique opportunity for educators to immerse themselves in the forefront of educational innovation. By attending, educators can stay abreast of the latest technological advancements, consolidate their vendor relationships, and network with industry leaders.
              </p>
              <p>
                Exclusive access ensures a focused environment where educators can explore cutting-edge products first-hand in workshops and gain valuable insights from the conferences. With an atmosphere tailored specifically for educators, ET TECH X is the premier destination for those seeking to elevate their practices.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Benefits */}
      <section className={`py-20 ${hrCard} border-y ${hrBorder} z-10 relative`}>
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Card 1 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className={`bg-[#0e141e] border ${hrBorder} rounded-xl p-10 hover:border-[#00ea64] transition-all duration-300 group`}
              >
                <div className={`w-14 h-14 rounded-xl bg-[#00ea64]/10 flex items-center justify-center mb-6 group-hover:bg-[#00ea64] transition-colors`}>
                  <HiOutlineLightningBolt className={`h-7 w-7 ${hrGreen} group-hover:text-black transition-colors`} />
                </div>
                <h2 className="text-2xl font-bold mb-4 text-white group-hover:text-[#00ea64] transition-colors">
                  Explore Latest Innovations
                </h2>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                  Discover cutting-edge educational equipment, AI-powered learning solutions, metaverse applications, 
                  and the latest in cyber security.
                </p>
                <ul className="space-y-3">
                  {[
                    "1800+ leading brands showcasing solutions",
                    "Hands-on demonstrations and trials",
                    "Live product demonstrations"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <svg className={`w-5 h-5 ${hrGreen} mr-3 mt-0.5`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-400 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className={`bg-[#0e141e] border ${hrBorder} rounded-xl p-10 hover:border-[#00ea64] transition-all duration-300 group`}
              >
                <div className={`w-14 h-14 rounded-xl bg-[#00ea64]/10 flex items-center justify-center mb-6 group-hover:bg-[#00ea64] transition-colors`}>
                  <HiOutlineUserGroup className={`h-7 w-7 ${hrGreen} group-hover:text-black transition-colors`} />
                </div>
                <h2 className="text-2xl font-bold mb-4 text-white group-hover:text-[#00ea64] transition-colors">
                  Network with Industry Leaders
                </h2>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                  Connect with over 25,000 attendees including educators, administrators, technology providers, 
                  and decision-makers.
                </p>
                <ul className="space-y-3">
                  {[
                    "3,500+ academicians and educators",
                    "1,000+ exhibitors and solution providers",
                    "Dedicated networking sessions"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <svg className={`w-5 h-5 ${hrGreen} mr-3 mt-0.5`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-400 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Card 3 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className={`bg-[#0e141e] border ${hrBorder} rounded-xl p-10 hover:border-[#00ea64] transition-all duration-300 group`}
              >
                <div className={`w-14 h-14 rounded-xl bg-[#00ea64]/10 flex items-center justify-center mb-6 group-hover:bg-[#00ea64] transition-colors`}>
                  <HiOutlineAcademicCap className={`h-7 w-7 ${hrGreen} group-hover:text-black transition-colors`} />
                </div>
                <h2 className="text-2xl font-bold mb-4 text-white group-hover:text-[#00ea64] transition-colors">
                  Learn from Experts
                </h2>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                  Attend insightful conferences, workshops, and seminars led by renowned speakers and 
                  thought leaders in educational technology.
                </p>
                <ul className="space-y-3">
                  {[
                    "Expert keynote sessions",
                    "Interactive panel discussions",
                    "Hands-on workshops"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <svg className={`w-5 h-5 ${hrGreen} mr-3 mt-0.5`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-400 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Card 4 */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className={`bg-[#0e141e] border ${hrBorder} rounded-xl p-10 hover:border-[#00ea64] transition-all duration-300 group`}
              >
                <div className={`w-14 h-14 rounded-xl bg-[#00ea64]/10 flex items-center justify-center mb-6 group-hover:bg-[#00ea64] transition-colors`}>
                  <HiOutlineTrendingUp className={`h-7 w-7 ${hrGreen} group-hover:text-black transition-colors`} />
                </div>
                <h2 className="text-2xl font-bold mb-4 text-white group-hover:text-[#00ea64] transition-colors">
                  Startup & Investment Opportunities
                </h2>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                  Meet 50+ startups and 500+ Investors including VCs, 
                  Investment Funds, and Angels looking for EdTech opportunities.
                </p>
                <ul className="space-y-3">
                  {[
                    "Startup showcase zone",
                    "Investor meetups",
                    "Pitch sessions and funding opportunities"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <svg className={`w-5 h-5 ${hrGreen} mr-3 mt-0.5`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-400 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Should Attend */}
      <section className="py-20 z-10 relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-8 text-white">
                Who Should <span className={hrGreen}>Attend?</span>
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed max-w-4xl mx-auto">
                ET TECH X welcomes a diverse range of professionals passionate about shaping the future of education. 
                Whether you're leading educational institutions, shaping policies, or developing innovative technologies.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Chairpersons & CEOs", subtitle: "Group of Schools" },
                { title: "Principals & Vice Principals", subtitle: "K-12 Institutions" },
                { title: "Vice Chancellors", subtitle: "Universities" },
                { title: "Directors", subtitle: "Schools & Colleges" },
                { title: "School Experts", subtitle: "Senior Teachers" },
                { title: "College Professors", subtitle: "Higher Education" },
                { title: "Policymakers", subtitle: "Government Bodies" },
                { title: "Key Officials", subtitle: "Exam Boards" },
                { title: "Ed-Tech Start-ups", subtitle: "Technology Innovators" },
                { title: "Content Creators", subtitle: "Educational Content" },
                { title: "Learning Resources", subtitle: "Training & Development" },
                { title: "Academicians", subtitle: "Research & Academia" },
                { title: "Trade Experts", subtitle: "Industry Specialists" },
                { title: "Consultants", subtitle: "Education Consulting" }
              ].map((attendee, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className={`${hrCard} border ${hrBorder} rounded-lg p-6 hover:border-[#00ea64] transition-colors duration-300 group`}
                >
                  <div className="flex items-start">
                    <div className={`w-1.5 h-12 ${hrBgGreen} rounded-full mr-4 opacity-70 group-hover:opacity-100 transition-opacity`}></div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#00ea64] transition-colors">
                        {attendee.title}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {attendee.subtitle}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Of Attending */}
      <section className={`py-16 ${hrCard} border-y ${hrBorder} z-10 relative`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
                Benefits Of <span className={hrGreen}>Attending</span>
              </h2>
            </motion.div>

            <div className={`bg-[#0e141e] border ${hrBorder} rounded-2xl p-8 md:p-12 shadow-xl hover:shadow-[0_0_30px_rgba(0,234,100,0.05)] transition-shadow duration-500`}>
              <p className="text-lg text-gray-400 leading-relaxed mb-6">
                The benefits of attending ET TECH X are manifold, offering participants an unparalleled opportunity to 
                immerse themselves in the forefront of educational innovation. By engaging with leading experts and industry 
                pioneers, attendees can gain valuable insights into the latest policies shaping the educational landscape.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed mb-6">
                Moreover, the event provides a platform to explore flexible technology solutions, streamline educational 
                planning, and support teachers through professional development initiatives.
              </p>
              <div className={`mt-8 p-6 rounded-xl border border-dashed ${hrBorder} bg-[#1c1e29]/50`}>
                <p className="text-xl font-semibold text-center text-white">
                  Join us at <span className={hrGreen}>ET TECH X</span> and unlock the full potential of education for a brighter future.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Benefits (Grid) */}
      <section className="py-16 z-10 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center text-white">More Reasons to Attend</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Exclusive Show Directory", desc: "Get access to comprehensive directories and reports to stay connected with exhibitors." },
                { title: "Awards & Recognition", desc: "Witness the recognition of excellence in educational technology through our prestigious awards." },
                { title: "Media Coverage", desc: "200+ journalists from 15+ nationalities cover the event, providing global exposure." },
                { title: "Knowledge Partners", desc: "Connect with leading industry associations, K12 partners, and knowledge partners." }
              ].map((item, idx) => (
                <div key={idx} className={`${hrCard} border ${hrBorder} rounded-lg p-8 hover:border-[#00ea64] transition-all duration-300`}>
                   <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                   <p className="text-gray-400 text-sm leading-relaxed">
                     {item.desc}
                   </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#0e141e] relative border-t border-gray-800 z-10">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-8">
              Ready to Experience <span className={hrGreen}>ET TECH X 2025?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              Register now to secure your spot at India's premier educational technology expo.
            </p>
            <div className="flex justify-center">
              <div className="relative group w-full sm:w-auto">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-[#00ea64] via-emerald-500 to-[#00ea64] rounded blur opacity-40 group-hover:opacity-100 transition duration-200"></div>
                  <button className={`relative w-full sm:w-auto ${hrBgGreen} hover:bg-[#00c354] text-black px-10 py-4 rounded-xl font-bold text-base transition-all`}>
                    Register as Visitor
                  </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyVisit;