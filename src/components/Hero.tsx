import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex flex-col">
      {/* Hero Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      {/* Hero Content */}
      <div className="relative z-10 flex items-center justify-center flex-grow px-4 text-center">
        <div className="max-w-4xl animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 font-playfair">
            Sukoon River Edge
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            Riverside Farmland Plots in the Heart of Nature
          </p>
          <Button 
            className="bg-river-600 hover:bg-river-700 text-white px-8 py-6 text-lg rounded-md"
            onClick={() => {
              const contactSection = document.getElementById("contact");
              contactSection?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Get in Touch <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
      
      {/* Arrow button at the bottom */}
      <div className="relative z-10 pb-8 flex justify-center">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full bg-white/20 hover:bg-white/30 text-white animate-bounce"
          onClick={() => {
            const neighborhoodSection = document.getElementById("neighborhood-section");
            neighborhoodSection?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <ArrowDown className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
};

export default Hero;
