import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowDown } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const Hero = () => {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [posterLoaded, setPosterLoaded] = useState(false);

  useEffect(() => {
    // Load low-quality poster image first
    const poster = new Image();
    poster.src = "/images/hero-poster.jpg";
    poster.onload = () => setPosterLoaded(true);

    // Set up Intersection Observer to load video when in viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && videoRef.current) {
            // Only load video when it's in the viewport
            const source = document.createElement('source');
            source.src = "/videos/hero.mp4";
            source.type = "video/mp4";
            videoRef.current.appendChild(source);
            observer.disconnect(); // Stop observing once loaded
          }
        });
      },
      {
        rootMargin: '200px', // Trigger when within 200px of viewport
        threshold: 0.1
      }
    );

    if (videoRef.current) {
      videoRef.current.addEventListener('loadeddata', () => {
        setIsVideoLoaded(true);
      });
      
      // Start observing the video element
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden flex flex-col">
      {/* Hero Background Video */}
      <div className="absolute inset-0 z-0">
        {/* Poster image (shown until video loads) */}
        {posterLoaded && !isVideoLoaded && (
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ 
              backgroundImage: "url('/images/hero-poster.jpg')",
              transition: "opacity 0.5s ease-in-out"
            }}
          />
        )}
        
        {/* Video - Loaded only when in viewport */}
        <video
          ref={videoRef}
          className={`w-full h-full object-cover transition-opacity duration-1000 ${
            isVideoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
        />
        
        {/* Overlay */}
        <div className={`absolute inset-0 ${isVideoLoaded ? 'bg-black/40' : 'bg-black/60'} transition-colors duration-1000`}></div>
      </div>
      
      {/* Hero Content */}
      <div className="relative z-10 flex items-center justify-center flex-grow px-4 text-center">
        <div className="max-w-4xl animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 font-playfair">
            Sukoon River Edge
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
          Farmland & Villas on the Kundalika River – Starting from only ₹125/sq.ft
          </p>
          <Button 
            className="bg-river-600 hover:bg-river-700 text-white px-8 py-6 text-lg rounded-md"
            onClick={() => {
              const contactSection = document.getElementById("contact");
              contactSection?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Book Your Farmland Now !<ArrowRight className="ml-2 h-5" />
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
