import { useState, useEffect, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

// Default logo (for when not scrolled)
const defaultLogo = "/lovable-uploads/Dhoot_logo.png";
// Scrolled logo (for when user scrolls down)
const scrolledLogo = "/lovable-uploads/Dhoot_logo_scrolled.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';
  
  // Function to determine link color class
  const getLinkClass = () => {
    return isScrolled || isContactPage ? 'text-gray-900' : 'text-white';
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-sm shadow-sm py-0"
          : "bg-transparent py-1"
      }`}
    >
      <div className="container mx-auto px-3 py-1 flex justify-between items-center">
        <Link to="/" className="flex items-center p-0 m-0">
          <img
            src={isScrolled ? scrolledLogo : defaultLogo}
            alt="Gaurav Dhoot Developers Pvt. Ltd."
            className={`transition-all duration-300 ${isScrolled ? 'h-16 md:h-16' : 'h-20 md:h-24'} p-0 m-0`}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link
            to="/"
            className={`${getLinkClass()} hover:text-river-600 font-medium transition-colors py-1`}
          >
            Home
          </Link>
          <Link
            to="#"
            className={`${getLinkClass()} hover:text-river-600 font-medium transition-colors py-1`}
          >
            Farm Plot
          </Link>
          <Link
            to="#"
            className={`${getLinkClass()} hover:text-river-600 font-medium transition-colors py-1`}
          >
            Villa Plot
          </Link>
          <Link
            to="/about"
            className={`${getLinkClass()} hover:text-river-600 font-medium transition-colors py-1`}
          >
            About Us
          </Link>
          <Link
            to="/contact"
            className={`${getLinkClass()} hover:text-river-600 font-medium transition-colors py-1`}
          >
            Contact Us
          </Link>
          <Button 
            className="bg-river-600 hover:bg-river-700 ml-4"
            onClick={() => {
              const contactSection = document.getElementById("contact");
              contactSection?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Book Now
          </Button>
        </nav>

        {/* Mobile menu button */}
        <button
          className={`md:hidden ${getLinkClass()}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-md py-2 px-3 animate-fade-in">
          <nav className="flex flex-col space-y-4">
            <Link
              to="/"
              className="text-gray-800 hover:text-river-600 font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-gray-800 hover:text-river-600 font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="text-gray-800 hover:text-river-600 font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact Us
            </Link>
            <Button 
              className="bg-river-600 hover:bg-river-700 w-full"
              onClick={() => {
                setIsMenuOpen(false);
                const contactSection = document.getElementById("contact");
                contactSection?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Get in Touch
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;