import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    // Check for user's preferred color scheme
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      document.documentElement.classList.add("dark");
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-sm border-b border-gray-200"
          : "bg-white"
      }`}
    >
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center py-5">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <span className="text-2xl font-bold text-black tracking-tight">
                ET TECH X
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-10">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-black"
                    : "text-gray-600 hover:text-black"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-black"
                    : "text-gray-600 hover:text-black"
                }`
              }
            >
              About Us
            </NavLink>
            <NavLink
              to="/conference"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-black"
                    : "text-gray-600 hover:text-black"
                }`
              }
            >
              Conference
            </NavLink>
            <NavLink
              to="/why-visit"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-black"
                    : "text-gray-600 hover:text-black"
                }`
              }
            >
              Why Visit
            </NavLink>
            <NavLink
              to="/why-exhibit"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-black"
                    : "text-gray-600 hover:text-black"
                }`
              }
            >
              Why Exhibit
            </NavLink>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-black"
                    : "text-gray-600 hover:text-black"
                }`
              }
            >
              Blog
            </NavLink>
            <NavLink
              to="/glimpse"
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-black"
                    : "text-gray-600 hover:text-black"
                }`
              }
            >
              Glimpse
            </NavLink>
          </nav>

          <div className="hidden md:flex items-center space-x-6">
            <a
              href="tel:+919346407359"
              className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
            >
              +91-9346407359
            </a>
            <Link
              to="/contact"
              className="px-6 py-2.5 bg-[#00ea64] text-black font-bold text-sm rounded-lg hover:bg-[#00c354] transition-all duration-200"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors text-black"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <HiX className="h-6 w-6" />
            ) : (
              <HiOutlineMenuAlt3 className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-200"
          >
            <div className="container mx-auto px-6 py-6 space-y-1">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `block py-3 px-4 text-base font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-gray-100 text-black"
                      : "text-gray-600 hover:bg-gray-50 hover:text-black"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `block py-3 px-4 text-base font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-gray-100 text-black"
                      : "text-gray-600 hover:bg-gray-50 hover:text-black"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </NavLink>
              <NavLink
                to="/conference"
                className={({ isActive }) =>
                  `block py-3 px-4 text-base font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-gray-100 text-black"
                      : "text-gray-600 hover:bg-gray-50 hover:text-black"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Conference
              </NavLink>
              <NavLink
                to="/why-visit"
                className={({ isActive }) =>
                  `block py-3 px-4 text-base font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-gray-100 text-black"
                      : "text-gray-600 hover:bg-gray-50 hover:text-black"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Why Visit
              </NavLink>
              <NavLink
                to="/why-exhibit"
                className={({ isActive }) =>
                  `block py-3 px-4 text-base font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-gray-100 text-black"
                      : "text-gray-600 hover:bg-gray-50 hover:text-black"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Why Exhibit
              </NavLink>
              <NavLink
                to="/blog"
                className={({ isActive }) =>
                  `block py-3 px-4 text-base font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-gray-100 text-black"
                      : "text-gray-600 hover:bg-gray-50 hover:text-black"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </NavLink>
              <NavLink
                to="/glimpse"
                className={({ isActive }) =>
                  `block py-3 px-4 text-base font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-gray-100 text-black"
                      : "text-gray-600 hover:bg-gray-50 hover:text-black"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Glimpse
              </NavLink>
              <div className="pt-4">
                <Link
                  to="/contact"
                  className="block px-6 py-3 text-center rounded-xl bg-black text-white font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
