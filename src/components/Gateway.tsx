
import { Button } from "@/components/ui/button";

const Gateway = () => {
  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 z-0">
        <img
          src="/lovable-uploads/74fca031-306f-4251-8e11-e3a59e0874e7.png"
          alt="Landscape view"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-playfair">
            The Gateway of Grand Possibilities
          </h2>
          <p className="text-lg mb-8">
            Sukoon River Edge redefines the essence of nature, tranquility, and investment excellence.
            Nestled on the serene banks of the Kundalika River, in Village Balhe, this thoughtfully 
            planned farmland community brings together scenic beauty and smart connectivity — making it 
            one of Maharashtra's most promising destinations.
          </p>
          <p className="text-xl font-medium mb-8 italic">
            "Brigade Gateway at Neopolis makes for an ideal lifestyle in a stellar location"
          </p>
          <Button 
            className="bg-river-600 hover:bg-river-700 text-white px-8 py-6 text-lg rounded-md"
            onClick={() => {
              const contactSection = document.getElementById("contact");
              contactSection?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Explore Opportunities
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Gateway;
