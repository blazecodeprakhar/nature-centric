import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-green-50">
      <Navbar />
      <div className="pt-24">
        <div className="container mx-auto px-4 mb-16 bg-green-50">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-playfair text-gray-800">
              Connect With Us
            </h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              We're excited to hear from you and help you find your perfect piece of paradise at Sukoon River Edge. 
              Reach out to us with any questions you may have about our farmland offerings.
            </p>
          </div>
        </div>
        <Contact />
      </div>
      <Footer />
    </div>
  );
};

export default ContactPage;
