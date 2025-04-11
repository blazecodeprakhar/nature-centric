import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";

const VideoSection = () => {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '50px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && videoRef.current) {
          videoRef.current.src = "/videos/hero.mp4";
          setIsVideoLoaded(true);
          observer.unobserve(entry.target);
        }
      });
    }, options);

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  return (
    <section className="py-20 text-white relative overflow-hidden min-h-[500px] flex items-center">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className={`w-full h-full object-cover transition-opacity duration-1000 ${
            isVideoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className={`absolute inset-0 ${isVideoLoaded ? 'bg-black/60' : 'bg-gray-900'}`}></div>
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-playfair">
            Let the Silence Speak.
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            No words. Just the river, the trees, and your peace waiting here.
          </p>
          <Button
            className="bg-river-600 hover:bg-river-700 text-white px-8 py-6 text-lg rounded-md"
            onClick={() => {
              const contactSection = document.getElementById("contact");
              contactSection?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Reach Out
          </Button>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
