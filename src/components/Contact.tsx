import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Send, Leaf } from "lucide-react";
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Replace these with your actual EmailJS credentials
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        message: formData.message,
      };

      await emailjs.send(
        'service_rx2gx1g', // EmailJS service ID
        'template_v5wyfum', // EmailJS template ID
        templateParams,
        'WS727OFj3x0IuhO97' // EmailJS public key
      );

      toast.success("Thank you for your message! We'll be in touch soon.");
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error('Error sending email:', error);
      toast.error("Sorry, there was an error sending your message. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-nature-50 to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-300 to-green-500"></div>
      <div className="absolute top-20 left-10 w-40 h-40 bg-green-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-60 h-60 bg-green-100 rounded-full opacity-30"></div>
      <div className="absolute top-40 right-20 w-20 h-20 bg-green-300 rounded-full opacity-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <Leaf className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3 font-playfair">
            Get in Touch
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Interested in owning a piece of paradise? Contact us to learn more about 
            Sukoon River Edge and how you can make it your own.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-1 space-y-8">
            <div className="flex items-start space-x-4 bg-white p-6 rounded-lg shadow-sm transition-transform duration-300 hover:shadow-md hover:-translate-y-1">
              <div className="bg-green-100 p-3 rounded-full">
                <MapPin className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">Our Location</h3>
                <p className="text-gray-600">
                  Village Balhe, Kundalika River<br />
                  Maharashtra, India
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4 bg-white p-6 rounded-lg shadow-sm transition-transform duration-300 hover:shadow-md hover:-translate-y-1">
              <div className="bg-green-100 p-3 rounded-full">
                <Phone className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">Phone Number</h3>
                <p className="text-gray-600">+91 98765 43210</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4 bg-white p-6 rounded-lg shadow-sm transition-transform duration-300 hover:shadow-md hover:-translate-y-1">
              <div className="bg-green-100 p-3 rounded-full">
                <Mail className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">Email Address</h3>
                <p className="text-gray-600">info@dhootrealty.com</p>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow-lg relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-300 to-green-500"></div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full border-green-200 focus:border-green-500 focus:ring-green-500"
                    disabled={isLoading}
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="w-full border-green-200 focus:border-green-500 focus:ring-green-500"
                    disabled={isLoading}
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full border-green-200 focus:border-green-500 focus:ring-green-500"
                  disabled={isLoading}
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Your Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="I'm interested in knowing more about Sukoon River Edge..."
                  required
                  className="w-full min-h-[120px] border-green-200 focus:border-green-500 focus:ring-green-500"
                  disabled={isLoading}
                />
              </div>
              
              <Button 
                type="submit" 
                className="bg-green-600 hover:bg-green-700 text-white w-full py-6 group disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isLoading}
              >
                <span>{isLoading ? 'Sending...' : 'Send Message'}</span>
                <Send className={`ml-2 h-5 w-5 ${isLoading ? '' : 'group-hover:translate-x-1'} transition-transform duration-300`} />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
