
// import { Link } from "react-router-dom";

// const Footer = () => {
//   const currentYear = new Date().getFullYear();
  
//   return (
//     <footer className="bg-gray-900 text-white pt-16 pb-8">
//       <div className="container mx-auto px-4">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
//           <div>
//             <Link to="/" className="block mb-6">
//               <img 
//                 src="/lovable-uploads/6da6f79e-c098-4c5a-8f56-be48d3f518ae.png" 
//                 alt="Dhoot Realty" 
//                 className="h-16"
//               />
//             </Link>
//             <p className="text-gray-400 mb-6">
//               Dhoot Realty presents Sukoon River Edge — a 64-acre riverside farmland 
//               haven where nature, peace, and timeless value come together.
//             </p>
//           </div>
          
//           <div>
//             <h3 className="text-xl font-bold mb-6">Quick Links</h3>
//             <ul className="space-y-3">
//               <li>
//                 <Link to="/" className="text-gray-400 hover:text-white transition-colors">
//                   Home
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/about" className="text-gray-400 hover:text-white transition-colors">
//                   About Us
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/properties" className="text-gray-400 hover:text-white transition-colors">
//                   Properties
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">
//                   Contact Us
//                 </Link>
//               </li>
//             </ul>
//           </div>
          
//           <div>
//             <h3 className="text-xl font-bold mb-6">Contact Info</h3>
//             <address className="not-italic text-gray-400 space-y-3">
//               <p>Village Balhe, Kundalika River</p>
//               <p>Maharashtra, India</p>
//               <p>Email: info@gauravdhootdev</p>
//               <p>Phone: +91 98765 43210</p>
//             </address>
//           </div>
//         </div>
        
//         <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
//           <p className="text-gray-500 mb-4 md:mb-0">
//             © {currentYear} Dhoot Realty. All Rights Reserved.
//           </p>
//           <div className="flex space-x-6">
//             <a href="#" className="text-gray-500 hover:text-white transition-colors">
//               Privacy Policy
//             </a>
//             <a href="#" className="text-gray-500 hover:text-white transition-colors">
//               Terms of Service
//             </a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
import React from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-green-50 text-gray-700">
      <div className="container mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h3 className="font-playfair text-xl font-semibold mb-4 text-gray-800">About Sukoon River Edge</h3>
            <p className="text-gray-600 mb-4">
              A peaceful riverside haven offering premium farmland plots in a serene natural setting by Gaurav Dhoot Developers Pvt. Ltd..
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-green-600 hover:text-green-800 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-green-600 hover:text-green-800 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-green-600 hover:text-green-800 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-green-600 hover:text-green-800 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-xl font-semibold mb-4 text-gray-800">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-600 hover:text-green-600 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 hover:text-green-600 transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-green-600 transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="font-playfair text-xl font-semibold mb-4 text-gray-800">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-600">
                  Sukoon River Edge,<br />
                  Village Balhe, on the banks of Kundalika River, Maharashtra
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                <span className="text-gray-600">+91-9689888333</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                <span className="text-gray-600">info@gauravdhootdevelopers.com</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-200" />
        
        {/* Copyright */}
        <div className="mt-8 text-center text-gray-600">
          <p>&copy; {new Date().getFullYear()} Sukoon River Edge by Gaurav Dhoot Developers Pvt. Ltd.. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
