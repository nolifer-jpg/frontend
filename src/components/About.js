import React from "react";
import { motion } from "framer-motion";
import { 
  Zap, 
  GraduationCap, 
  TrendingUp, 
  Users, 
  Award, 
  Presentation, 
  BookOpen, 
  Building2, 
  Briefcase 
} from "lucide-react";

export default function About() {
  // Brand Colors from Home Page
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
              About <span className={hrGreen}>ET TECH X</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto">
              The forefront of educational innovation and the ultimate destination for shaping the future of learning.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Main Welcome Section */}
      <section className={`py-20 ${hrCard} border-y ${hrBorder} z-10 relative`}>
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-white">
                Welcome to <span className={hrGreen}>The Future</span>
              </h2>
              <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
                <p>
                  Welcome to ET TECH X, the forefront of educational innovation and the ultimate destination for those 
                  passionate about shaping the future of learning. At ET TECH X, we are dedicated to revolutionizing 
                  the way knowledge is acquired, shared, and experienced through a <strong className="text-white">Mega Expo</strong>, 
                  <strong className="text-white"> Stellar Conferences</strong>, <strong className="text-white">Exciting Workshops</strong>, and 
                  <strong className="text-white"> Glittering Award Ceremonies</strong>.
                </p>
                <p>
                  As pioneers in educational research, training resources, and the EdTech industry, we are 
                  committed to providing a platform that showcases cutting-edge solutions, fosters collaboration, and 
                  inspires educators and learners alike.
                </p>
                <div className="p-6 border border-gray-800 rounded bg-[#0e141e] mt-8">
                    <p>
                    This platform is powered by <strong className={hrGreen}>Edu Expo Global Private Limited</strong>, 
                    a company by Brainfeed Magazine and SD Promo Media, ensuring a wealth of expertise and resources 
                    dedicated to advancing education.
                    </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 z-10 relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
                Our Mission
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                To unlock the full potential of every learner and build a brighter future through education.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  icon: BookOpen, 
                  title: "For Teachers", 
                  desc: "Looking to engage your students in new and exciting ways with innovative teaching tools." 
                },
                { 
                  icon: TrendingUp, 
                  title: "For Administrators", 
                  desc: "School administrators seeking to enhance learning outcomes with cutting-edge solutions." 
                },
                { 
                  icon: GraduationCap, 
                  title: "For Learners", 
                  desc: "Individuals eager to expand their knowledge horizons with tools, resources, and expertise." 
                }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`${hrCard} border ${hrBorder} rounded p-10 text-center hover:border-[#00ea64] transition-all duration-300 group hover:shadow-[0_0_20px_rgba(0,234,100,0.1)]`}
                >
                  <div className={`w-14 h-14 rounded bg-[#00ea64]/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-[#00ea64] transition-colors`}>
                    <item.icon className={`h-7 w-7 ${hrGreen} group-hover:text-black transition-colors`} />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-white group-hover:text-[#00ea64] transition-colors">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className={`py-16 ${hrCard} border-y ${hrBorder} z-10 relative`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center text-white">
              What We Offer
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Zap, title: "Mega Expo", desc: "Showcasing 1,000+ exhibitors and 1,800+ brands with cutting-edge solutions" },
                { icon: Presentation, title: "Stellar Conferences", desc: "Renowned speakers sharing insights on educational innovation" },
                { icon: Users, title: "Exciting Workshops", desc: "Hands-on learning experiences with practical takeaways" },
                { icon: Award, title: "Award Ceremonies", desc: "Recognizing excellence and innovation in educational technology" },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-[#0e141e] border border-gray-800 rounded-xl p-6 text-center hover:border-[#00ea64] transition-all duration-300 group"
                >
                  <div className={`w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center border border-gray-700 group-hover:border-[#00ea64]`}>
                    <item.icon className={`h-6 w-6 text-gray-300 group-hover:${hrGreen} transition-colors`} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-[#00ea64] transition-colors">{item.title}</h3>
                  <p className="text-gray-400 text-sm">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Company Information - Edu Expo Global */}
      <section className="py-16 z-10 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`${hrCard} border ${hrBorder} rounded-2xl p-8 md:p-12 shadow-xl mb-12`}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                <div className="md:col-span-1">
                  <div className="bg-[#0e141e] border border-gray-800 rounded-xl p-8 flex items-center justify-center h-48">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-white mb-2 tracking-tighter">EDU EXPO</div>
                      <div className={`text-2xl font-semibold ${hrGreen} tracking-widest`}>GLOBAL</div>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <h2 className="text-3xl font-bold mb-4 text-white">
                    Edu Expo Global Private Limited
                  </h2>
                  <p className="text-lg text-gray-400 mb-4">
                    Edu Expo Global Private Limited is a pioneering company dedicated to promoting excellence in 
                    education through innovative solutions and platforms. We unite key figures in Education Technology 
                    to create transformative experiences.
                  </p>
                  <p className="text-base text-gray-500">
                    Born out of the association between <strong className="text-white">Kakani Edu Media Pvt Ltd 
                    (Brainfeed Magazine)</strong> and <strong className="text-white">S D Promo Media Private Limited</strong>, 
                    we bring together decades of expertise.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Partner Companies */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Brainfeed Magazine */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`${hrCard} border ${hrBorder} rounded-xl p-8 hover:border-[#00ea64] transition-colors duration-300`}
              >
                <div className="bg-[#0e141e] border border-gray-800 rounded-lg p-6 mb-6 flex items-center justify-center">
                    <div className="flex items-center gap-3">
                        <BookOpen className={hrGreen} />
                        <span className="text-xl font-bold text-white">BRAINFEED <span className="text-gray-500">MAGAZINE</span></span>
                    </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Brainfeed Magazine</h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  A respected name in education institutions across India. 
                  Conducting Edu-leader conferences and Awards for <strong className="text-white">11 years</strong>.
                </p>
                
                <div className="mt-6 pt-6 border-t border-gray-800">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className={`text-3xl font-bold ${hrGreen} font-mono`}>11+</div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Years Exp.</div>
                    </div>
                    <div>
                      <div className={`text-3xl font-bold ${hrGreen} font-mono`}>2L+</div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Readership</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* SD Promo Media */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`${hrCard} border ${hrBorder} rounded-xl p-8 hover:border-[#00ea64] transition-colors duration-300`}
              >
                <div className="bg-[#0e141e] border border-gray-800 rounded-lg p-6 mb-6 flex items-center justify-center">
                    <div className="flex items-center gap-3">
                        <Building2 className={hrGreen} />
                        <span className="text-xl font-bold text-white">SD PROMO <span className="text-gray-500">MEDIA</span></span>
                    </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">
                  S D Promo Media Pvt Ltd
                </h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  One of <strong className="text-white">India's leading Expo organizing companies</strong>. 
                  Their expertise in organizing successful Expos is unparalleled.
                </p>
                
                <div className="mt-6 pt-6 border-t border-gray-800">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className={`text-3xl font-bold ${hrGreen} font-mono`}>12+</div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Expo Brands</div>
                    </div>
                    <div>
                      <div className={`text-3xl font-bold ${hrGreen} font-mono`}>#1</div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Organizer</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Statement / CTA */}
      <section className="py-24 bg-[#0e141e] relative border-t border-gray-800 z-10">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-5xl font-bold text-white mb-8">
                Together, Let's Shape the <br />
                <span className={hrGreen}>Future of Education</span>
              </h2>
              <p className="text-xl text-gray-400 mb-10 leading-relaxed">
                One breakthrough at a time. Welcome to ET TECH X.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                {/* Primary Button */}
                <div className="relative group w-full sm:w-auto">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-[#00ea64] via-emerald-500 to-[#00ea64] rounded blur opacity-40 group-hover:opacity-100 transition duration-200"></div>
                    <button className={`relative w-full sm:w-auto ${hrBgGreen} hover:bg-[#00c354] text-black px-8 py-4 rounded font-bold text-base transition-all`}>
                      Get in Touch
                    </button>
                </div>
                
                {/* Secondary Button */}
                <div className="relative group w-full sm:w-auto">
                    <div className="absolute -inset-0.5 bg-[#00ea64] rounded blur opacity-0 group-hover:opacity-30 transition duration-200"></div>
                    <button className="relative w-full sm:w-auto px-8 py-4 rounded bg-[#0e141e] border border-gray-600 text-white font-medium text-base hover:border-[#00ea64] transition-all">
                      Register Now
                    </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}