import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Leaf, Target, Heart } from "lucide-react";

const About = () => {
  return (
    
    
    <div className="min-h-screen bg-green-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 bg-gradient-to-b from-green-50 to-white overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            className="w-full h-full object-cover"
          >
            <source src="/videos/about_hero.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Hero Content - REPLACED with content from Hero.tsx */}
        <div className="container mx-auto px-4 relative z-10 flex items-center justify-center h-full"> {/* Adjusted for full height */}
          <div className="max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 font-playfair">
              Dhoot Realty — Building with Purpose
            </h1>
            {/* <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              At Dhoot Realty, we create spaces that go beyond walls — places where nature, comfort, and peace come together. 
              With a strong focus on quality and trust, our projects are designed to add long-term value and a better way of living.
            </p> */}
          </div>
        </div>
      </section>
      

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="text-center p-8 rounded-2xl hover:bg-green-50 transition-all duration-300 hover:shadow-xl cursor-pointer group">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors duration-300">
                <Leaf className="h-8 w-8 text-green-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-playfair group-hover:text-green-700 transition-colors duration-300">Sustainable Living</h3>
              <p className="text-gray-600 group-hover:text-gray-700">Creating spaces that harmonize with nature and promote sustainable living practices.</p>
            </div>
            <div className="text-center p-8 rounded-2xl hover:bg-green-50 transition-all duration-300 hover:shadow-xl cursor-pointer group">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors duration-300">
                <Target className="h-8 w-8 text-green-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-playfair group-hover:text-green-700 transition-colors duration-300">Strategic Location</h3>
              <p className="text-gray-600 group-hover:text-gray-700">Perfectly positioned for accessibility while maintaining the serenity of nature.</p>
            </div>
            <div className="text-center p-8 rounded-2xl hover:bg-green-50 transition-all duration-300 hover:shadow-xl cursor-pointer group">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors duration-300">
                <Heart className="h-8 w-8 text-green-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-playfair group-hover:text-green-700 transition-colors duration-300">Quality Living</h3>
              <p className="text-gray-600 group-hover:text-gray-700">Committed to delivering the highest standards of comfort and lifestyle.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 p-8 md:p-12">
                <h2 className="text-3xl font-bold mb-6 font-playfair text-gray-800">Our Vision</h2>
                <p className="text-gray-700 mb-6">
                  Sukoon River Edge is our vision of peaceful living — a green escape that lets you invest in nature, tranquility, 
                  and a lifestyle that feels just right.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <span>Value for money, great place, peace, and greenery</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <span>A stunning farmland just 15 km from Pali</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <span>8 km from Mumbai-Goa Highway</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <span>Farmland starting from 20,000 sq ft onwards*</span>
                  </li>
                </ul>
              </div>
              <div className="md:w-1/2 bg-green-100 p-8 md:p-12 flex items-center group cursor-pointer overflow-hidden">
                <img 
                  src="/lovable-uploads/74fca031-306f-4251-8e11-e3a59e0874e7.png"
                  alt="Sukoon River Edge Vision"
                  className="rounded-lg shadow-lg w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plot Layout Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="bg-green-600 mb-4">Master Plan</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 font-playfair text-gray-800">Plot Layout</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Discover our thoughtfully designed plot layout that maximizes views, privacy, and connection with nature.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl max-w-4xl mx-auto group cursor-pointer hover:shadow-2xl transition-all duration-300">
              <img 
                src="/lovable-uploads/plot.png"
                alt="Sukoon River Edge Plot Layout"
                className="w-full h-auto object-contain "
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;