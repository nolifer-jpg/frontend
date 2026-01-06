import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiPhone, HiMail, HiLocationMarker, HiArrowRight } from 'react-icons/hi';

const ContactUs = () => {
  // Brand Colors constants
  const hrGreen = "text-[#00ea64]";
  const hrBgGreen = "bg-[#00ea64]";
  const hrDark = "bg-[#0e141e]";
  const hrCard = "bg-[#1c1e29]";
  const hrBorder = "border-gray-800";

  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    countryCode: '+91',
    mobile: '',
    email: '',
    institution: '',
    city: '',
    message: '',
    captcha: ''
  });

  const [captchaAnswer] = useState(8); // Answer for 1 + 7

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate CAPTCHA
    if (parseInt(formData.captcha) !== captchaAnswer) {
      alert('Incorrect CAPTCHA answer. Please try again.');
      return;
    }

    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for contacting us! We will get back to you soon.');
    
    // Reset form
    setFormData({
      name: '',
      designation: '',
      countryCode: '+91',
      mobile: '',
      email: '',
      institution: '',
      city: '',
      message: '',
      captcha: ''
    });
  };

  // Input styles helper
  const inputClasses = `w-full px-4 py-3 bg-[#0e141e] border ${hrBorder} rounded-xl focus:ring-1 focus:ring-[#00ea64] focus:border-[#00ea64] text-white placeholder-gray-500 transition-all outline-none`;
  const labelClasses = "block text-sm font-medium text-gray-300 mb-2";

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
      <section className="relative py-16 z-10">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div 
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 tracking-tight">
              Get In <span className={hrGreen}>Touch</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className={`py-16 ${hrCard} border-y ${hrBorder} z-10 relative`}>
        <div className="container mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              
              {/* Left Column - Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className={`bg-[#0e141e] border ${hrBorder} rounded-2xl p-10 hover:border-[#00ea64]/30 transition-colors`}>
                  <h2 className="text-3xl font-bold text-white mb-8">
                    Send us a <span className={hrGreen}>Message</span>
                  </h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className={labelClasses}>
                        Name <span className="text-[#00ea64]">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className={inputClasses}
                        placeholder="Enter your full name"
                      />
                    </div>

                    {/* Designation */}
                    <div>
                      <label htmlFor="designation" className={labelClasses}>
                        Designation <span className="text-[#00ea64]">*</span>
                      </label>
                      <select
                        id="designation"
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                        required
                        className={inputClasses}
                      >
                        <option value="">Select your designation</option>
                        <option value="Principal">Principal</option>
                        <option value="Director">Director</option>
                        <option value="Teacher">Teacher</option>
                        <option value="Administrator">Administrator</option>
                        <option value="EdTech Professional">EdTech Professional</option>
                        <option value="Business Owner">Business Owner</option>
                        <option value="Investor">Investor</option>
                        <option value="Student">Student</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    {/* Mobile Number with Country Code */}
                    <div>
                      <label htmlFor="mobile" className={labelClasses}>
                        Mobile Number <span className="text-[#00ea64]">*</span>
                      </label>
                      <div className="flex gap-2">
                        <select
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={handleChange}
                          className={`w-24 px-2 py-3 bg-[#0e141e] border ${hrBorder} rounded-xl focus:ring-1 focus:ring-[#00ea64] focus:border-[#00ea64] text-white outline-none`}
                        >
                          <option value="+91">+91</option>
                          <option value="+1">+1</option>
                          <option value="+44">+44</option>
                          <option value="+86">+86</option>
                          <option value="+971">+971</option>
                          <option value="+61">+61</option>
                          <option value="+65">+65</option>
                        </select>
                        <input
                          type="tel"
                          id="mobile"
                          name="mobile"
                          value={formData.mobile}
                          onChange={handleChange}
                          required
                          pattern="[0-9]{10}"
                          className={`flex-1 ${inputClasses}`}
                          placeholder="Enter 10-digit mobile number"
                        />
                      </div>
                    </div>

                    {/* Email Address */}
                    <div>
                      <label htmlFor="email" className={labelClasses}>
                        Email Address <span className="text-[#00ea64]">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={inputClasses}
                        placeholder="Enter your email address"
                      />
                    </div>

                    {/* Institution / Organization */}
                    <div>
                      <label htmlFor="institution" className={labelClasses}>
                        Institution / Organization <span className="text-[#00ea64]">*</span>
                      </label>
                      <input
                        type="text"
                        id="institution"
                        name="institution"
                        value={formData.institution}
                        onChange={handleChange}
                        required
                        className={inputClasses}
                        placeholder="Enter your institution or organization"
                      />
                    </div>

                    {/* City Name */}
                    <div>
                      <label htmlFor="city" className={labelClasses}>
                        City Name <span className="text-[#00ea64]">*</span>
                      </label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        className={inputClasses}
                        placeholder="Enter your city"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className={labelClasses}>
                        Message <span className="text-[#00ea64]">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="4"
                        className={`${inputClasses} resize-none`}
                        placeholder="Tell us how we can help you..."
                      />
                    </div>

                    {/* CAPTCHA */}
                    <div>
                      <label htmlFor="captcha" className={labelClasses}>
                        Security Check: What is 1 + 7? <span className="text-[#00ea64]">*</span>
                      </label>
                      <input
                        type="number"
                        id="captcha"
                        name="captcha"
                        value={formData.captcha}
                        onChange={handleChange}
                        required
                        className={inputClasses}
                        placeholder="Enter the answer"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#00ea64] via-emerald-500 to-[#00ea64] rounded-xl blur opacity-40 group-hover:opacity-100 transition duration-200"></div>
                        <button
                        type="submit"
                        className={`relative w-full ${hrBgGreen} hover:bg-[#00c354] text-black font-bold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2`}
                        >
                        Submit Message
                        <HiArrowRight className="h-5 w-5" />
                        </button>
                    </div>
                  </form>
                </div>
              </motion.div>

              {/* Right Column - Office Information Cards */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {/* Hyderabad Office Card */}
                <div className={`bg-[#0e141e] border ${hrBorder} rounded-2xl p-10 hover:border-[#00ea64] transition-colors duration-300 group`}>
                  <div className="flex items-center mb-6">
                    <div className={`w-12 h-12 rounded-xl p-3 flex items-center justify-center mr-4 bg-[#00ea64]/10`}>
                      <HiLocationMarker className={`h-6 w-6 ${hrGreen}`} />
                    </div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-[#00ea64] transition-colors">
                      Hyderabad Office
                    </h3>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <p className="font-semibold text-lg text-white mb-2">
                        EDU EXPO GLOBAL PVT LTD
                      </p>
                      <p className="text-gray-400 leading-relaxed">
                        Plot No. 47, PAR Richmond Park,<br/>
                        Kondapur, Hyderabad,<br/>
                        Telangana - 500084, India
                      </p>
                    </div>

                    <div className="flex items-start pt-2">
                      <HiPhone className={`h-5 w-5 ${hrGreen} mr-3 mt-1 flex-shrink-0`} />
                      <div>
                        <p className="text-gray-300 font-medium">+91-9346407359</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <HiMail className={`h-5 w-5 ${hrGreen} mr-3 mt-1 flex-shrink-0`} />
                      <div>
                        <a href="mailto:info@ettechx.com" className="text-gray-300 hover:text-[#00ea64] font-medium transition-colors">
                          info@ettechx.com
                        </a>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-800">
                      <p className="font-semibold text-white mb-4">
                        Contact Persons:
                      </p>
                      <div className="space-y-3">
                        <div className="bg-[#1c1e29] border border-gray-800 p-4 rounded-xl">
                          <p className="font-medium text-white">Sachin Gupta</p>
                          <p className="text-sm text-gray-500 mt-1">+91-80088 45432</p>
                          <a href="mailto:sachin@ettechx.com" className="text-sm text-[#00ea64] hover:underline">
                            sachin@ettechx.com
                          </a>
                        </div>
                        <div className="bg-[#1c1e29] border border-gray-800 p-4 rounded-xl">
                          <p className="font-medium text-white">Pallav Singh</p>
                          <p className="text-sm text-gray-500 mt-1">+91-81309 90685</p>
                          <a href="mailto:pallav@ettechx.com" className="text-sm text-[#00ea64] hover:underline">
                            pallav@ettechx.com
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Noida Office Card */}
                <div className={`bg-[#0e141e] border ${hrBorder} rounded-2xl p-10 hover:border-[#00ea64] transition-colors duration-300 group`}>
                  <div className="flex items-center mb-6">
                    <div className={`w-12 h-12 rounded-xl p-3 flex items-center justify-center mr-4 bg-[#00ea64]/10`}>
                      <HiLocationMarker className={`h-6 w-6 ${hrGreen}`} />
                    </div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-[#00ea64] transition-colors">
                      Noida Office
                    </h3>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <p className="font-semibold text-lg text-white mb-2">
                        EDU EXPO GLOBAL PVT LTD
                      </p>
                      <p className="text-gray-400 leading-relaxed">
                        B-820, 8th Floor, Tower-B,<br/>
                        Noida One IT Park, Sector-62,<br/>
                        Noida – 201309, India
                      </p>
                    </div>

                    <div className="flex items-start pt-2">
                      <HiPhone className={`h-5 w-5 ${hrGreen} mr-3 mt-1 flex-shrink-0`} />
                      <div>
                        <p className="text-gray-300 font-medium">+91-8130990660</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <HiMail className={`h-5 w-5 ${hrGreen} mr-3 mt-1 flex-shrink-0`} />
                      <div>
                        <a href="mailto:info@ettechx.com" className="text-gray-300 hover:text-[#00ea64] font-medium transition-colors">
                          info@ettechx.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Event Information Card */}
                <div className="relative overflow-hidden rounded-2xl p-10">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0e141e] to-black border border-[#00ea64] z-0"></div>
                    <div className="relative z-10 text-white">
                        <h3 className="text-2xl font-bold mb-4 text-[#00ea64]">Event Information</h3>
                        <div className="space-y-2">
                            <p className="text-xl font-semibold">11 - 12 - 13 December 2025</p>
                            <p className="text-lg text-gray-400">HITEX Exhibition Centre, Hyderabad</p>
                        </div>
                    </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;