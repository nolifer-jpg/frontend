import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCalendar, HiOutlineUser } from 'react-icons/hi';

const Blog = () => {
  // Brand Colors constants
  const hrGreen = "text-[#00ea64]";
  const hrBgGreen = "bg-[#00ea64]";
  const hrDark = "bg-[#0e141e]";
  const hrCard = "bg-[#1c1e29]";
  const hrBorder = "border-gray-800";

  const blogPosts = [
    {
      id: 1,
      title: "The Future of AI in Education",
      excerpt: "Exploring how artificial intelligence is transforming the educational landscape and creating new opportunities for personalized learning.",
      author: "Dr. Priya Sharma",
      date: "December 1, 2024",
      category: "Technology",
      image: "https://via.placeholder.com/400x250/1c1e29/00ea64?text=AI+in+Education"
    },
    {
      id: 2,
      title: "Metaverse and Immersive Learning",
      excerpt: "How virtual and augmented reality are creating new dimensions in educational content delivery and student engagement.",
      author: "Rajesh Kumar",
      date: "November 28, 2024",
      category: "Innovation",
      image: "https://via.placeholder.com/400x250/1c1e29/00ea64?text=Metaverse+Learning"
    },
    {
      id: 3,
      title: "Cybersecurity in Educational Institutions",
      excerpt: "Essential strategies and best practices for protecting student data and institutional information in the digital age.",
      author: "Anita Desai",
      date: "November 25, 2024",
      category: "Security",
      image: "https://via.placeholder.com/400x250/1c1e29/00ea64?text=Cybersecurity"
    },
    {
      id: 4,
      title: "EdTech Startups: Funding Strategies",
      excerpt: "Insights from successful EdTech entrepreneurs on securing investment and scaling educational technology solutions.",
      author: "Vikram Malhotra",
      date: "November 20, 2024",
      category: "Business",
      image: "https://via.placeholder.com/400x250/1c1e29/00ea64?text=Startup+Growth"
    },
    {
      id: 5,
      title: "Hybrid Learning Models: Best Practices",
      excerpt: "Effective strategies for implementing hybrid learning environments that combine online and in-person education.",
      author: "Meera Patel",
      date: "November 15, 2024",
      category: "Pedagogy",
      image: "https://via.placeholder.com/400x250/1c1e29/00ea64?text=Hybrid+Learning"
    },
    {
      id: 6,
      title: "Assessment Technologies & Analytics",
      excerpt: "How data-driven insights are revolutionizing student assessment and personalized learning pathways.",
      author: "Suresh Reddy",
      date: "November 10, 2024",
      category: "Analytics",
      image: "https://via.placeholder.com/400x250/1c1e29/00ea64?text=Learning+Analytics"
    }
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
              ET TECH X <span className={hrGreen}>Blog</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Insights, trends, and innovations in educational technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className={`py-20 ${hrCard} border-y ${hrBorder} z-10 relative`}>
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-white">Featured <span className={hrGreen}>Article</span></h2>
            <motion.div 
              className={`bg-[#0e141e] border ${hrBorder} rounded-xl overflow-hidden hover:border-[#00ea64] transition-all duration-300 shadow-xl`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="h-64 md:h-auto bg-gray-800 relative">
                  <img 
                    src="https://via.placeholder.com/600x400/2a2d3a/00ea64?text=Featured+Article" 
                    alt="Featured" 
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e141e] to-transparent md:bg-gradient-to-r"></div>
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <span className={`inline-block px-3 py-1 ${hrBgGreen} text-black text-sm font-bold rounded mb-4 self-start`}>
                    Featured
                  </span>
                  <h3 className="text-3xl font-bold mb-4 text-white hover:text-[#00ea64] transition-colors cursor-pointer">
                    ET TECH X 2025: What to Expect
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    Get an exclusive preview of the upcoming ET TECH X expo, featuring groundbreaking innovations, 
                    industry-leading speakers, and unprecedented networking opportunities.
                  </p>
                  <div className="flex items-center text-sm text-gray-500 mb-8">
                    <HiOutlineUser className={`h-5 w-5 mr-2 ${hrGreen}`} />
                    <span className="mr-4">Editorial Team</span>
                    <HiOutlineCalendar className={`h-5 w-5 mr-2 ${hrGreen}`} />
                    <span>December 5, 2024</span>
                  </div>
                  
                  <div className="relative group self-start">
                    <div className="absolute -inset-0.5 bg-[#00ea64] rounded blur opacity-20 group-hover:opacity-60 transition duration-200"></div>
                    <button className={`relative px-6 py-3 ${hrCard} border border-[#00ea64] text-white font-semibold rounded hover:bg-[#00ea64] hover:text-black transition-all duration-300`}>
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 z-10 relative">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-white">Latest <span className={hrGreen}>Articles</span></h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`${hrCard} border ${hrBorder} rounded-2xl overflow-hidden hover:border-[#00ea64] transition-all duration-300 group flex flex-col`}
                >
                  <div className="h-48 overflow-hidden relative">
                    <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                    />
                    <div className="absolute top-4 left-4">
                        <span className={`inline-block px-3 py-1 bg-black/80 backdrop-blur-sm border border-gray-700 text-[#00ea64] text-xs font-bold rounded-full`}>
                        {post.category}
                        </span>
                    </div>
                  </div>

                  <div className="p-8 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-[#00ea64] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-400 mb-6 line-clamp-3 leading-relaxed text-sm flex-grow">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center text-sm text-gray-500 mb-6 pt-4 border-t border-gray-800">
                      <HiOutlineUser className={`h-4 w-4 mr-2 ${hrGreen}`} />
                      <span className="mr-4 truncate">{post.author}</span>
                      <HiOutlineCalendar className={`h-4 w-4 mr-2 ${hrGreen}`} />
                      <span className="whitespace-nowrap">{post.date}</span>
                    </div>
                    <button className={`text-white font-medium hover:text-[#00ea64] transition-colors flex items-center group-hover:translate-x-2 duration-300`}>
                      Read More <span className="ml-2">→</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Load More Button */}
            <div className="mt-16 text-center">
                <div className="relative group inline-block">
                    <div className="absolute -inset-0.5 bg-[#00ea64] rounded blur opacity-20 group-hover:opacity-60 transition duration-200"></div>
                    <button className={`relative px-8 py-4 ${hrDark} border border-gray-600 text-white font-medium rounded-xl hover:border-[#00ea64] transition-all duration-200`}>
                        Load More Articles
                    </button>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className={`py-24 ${hrCard} border-t ${hrBorder} relative z-10`}>
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-white">
              Subscribe to Our <span className={hrGreen}>Newsletter</span>
            </h2>
            <p className="text-lg text-gray-400 mb-10 leading-relaxed">
              Get the latest insights, trends, and updates from ET TECH X delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-xl bg-[#0e141e] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#00ea64] focus:border-[#00ea64] transition-all"
              />
              <button className={`px-8 py-4 ${hrBgGreen} text-black font-bold rounded-xl hover:bg-[#00c354] transition-all duration-200`}>
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;