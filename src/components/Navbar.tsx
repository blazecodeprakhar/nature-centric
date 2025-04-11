
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
          ? "bg-white/95 backdrop-blur-sm shadow-sm py-0.3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <img
            src="/lovable-uploads/Dhoot_logo.png"
            alt="Dhoot Realty"
            className="h-16 md:h-20"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link
            to="/"
            className="text-gray-900 hover:text-river-600 font-medium transition-colors"
          >
            Home
          </Link>
          <Link
            to="#"
            className="text-gray-900 hover:text-river-600 font-medium transition-colors"
          >
            Farm Plot
          </Link>
          <Link
            to="#"
            className="text-gray-900 hover:text-river-600 font-medium transition-colors"
          >
            Villa Plot
          </Link>
          <Link
            to="/about"
            className="text-gray-900 hover:text-river-600 font-medium transition-colors"
          >
            About Us
          </Link>
          <Link
            to="/contact"
            className="text-gray-900 hover:text-river-600 font-medium transition-colors"
          >
            Contact Us
          </Link>
          <Button className="bg-river-600 hover:bg-river-700 ml-4"
          onClick={() => {
            const contactSection = document.getElementById("contact");
            contactSection?.scrollIntoView({ behavior: "smooth" });
          }}>
            Get in Touch
          </Button>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-gray-800"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-md py-4 px-4 animate-fade-in">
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
            {/* <Link
              to="/properties"
              className="text-gray-800 hover:text-river-600 font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Properties
            </Link> */}
            <Link
              to="/contact"
              className="text-gray-800 hover:text-river-600 font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact Us
            </Link>
            <Button 
              className="bg-river-600 hover:bg-river-700 w-full"
              onClick={() => setIsMenuOpen(false)}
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
