
import { Button } from "@/components/ui/button";

const VideoSection = () => {
  return (
    <section className="py-20 text-white relative overflow-hidden min-h-[500px] flex items-center">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source
            src="/videos/hero.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/60"></div>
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
