import { Play } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/ui/carousel";

// Sample video URLs (replace with actual video URLs)
const sampleVideos = [
  "/videos/River.mp4",
  "/videos/Nature.mp4",
  "/videos/farmland.mp4",
  "/videos/Villa.mp4"
];

const features = [
  {
    title: "Riverside Living",
    description: "Wake up to the gentle murmur of the Kundalika River. Every plot at Sukoon River Edge offers serene views, riverside bliss, and a space to unwind — naturally.",
    videoSrc: sampleVideos[0],
    posterSrc: "/images/river-poster.jpg"
  },
  {
    title: "Embrace Nature",
    description: "Surrounded by lush greens, fruit trees, and the melody of birds, Sukoon is not just land — it's your personal nature zone, where biodiversity thrives and calm lives.",
    videoSrc: sampleVideos[1],
    posterSrc: "/images/nature-poster.jpg"
  },
  {
    title: "Own Farmland",
    description: "Get back to your roots with fertile farmland that's perfect for weekend farming or long-term investment. From mangoes to marigolds — plant, grow, and harvest your joy.",
    videoSrc: sampleVideos[2],
    posterSrc: "/images/farmland-poster.jpg"
  },
  {
    title: "Build Your Dream Villa",
    description: "Whether it's a cozy weekend nest or a modern farmhouse, you can build the villa you've always dreamed of. With space, views, and soul — it's all yours.",
    videoSrc: sampleVideos[3],
    posterSrc: "/images/villa-poster.jpg"
  }
];

const FeatureCard = ({ 
  title, 
  description, 
  videoSrc, 
  posterSrc 
}: { 
  title: string; 
  description: string; 
  videoSrc: string;
  posterSrc: string;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '50px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsInView(true);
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
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
      <div className="relative h-[650px] w-full overflow-hidden rounded-2xl">
        {/* Poster Image (shown until video loads) */}
        <div 
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${
            isInView ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ 
            backgroundImage: `url('${posterSrc}')`,
          }}
        />
        
        {/* Video */}
        <video
          ref={videoRef}
          className={`w-full h-full object-cover group-hover:scale-110 transition-all duration-500 ${
            isInView ? 'opacity-100' : 'opacity-0'
          }`}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          src={isInView ? videoSrc : ''}
        />
        
        {/* Title Overlay */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center">
          <div className="bg-white/90 px-6 py-2 rounded-full transform transition-all duration-500 group-hover:bg-white group-hover:scale-110 group-hover:shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 font-playfair group-hover:text-green-700">{title}</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  return (
    <section className="py-8 pb-40">
      <div className="container mx-auto px-4 max-w-[1600px]">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center font-playfair">
          Our Features
        </h2>
        
        {/* Mobile view: Carousel */}
        <div className="md:hidden">
          <Carousel className="w-full">
            <CarouselContent>
              {features.map((feature, index) => (
                <CarouselItem key={index} className="pl-4">
                  <FeatureCard
                    title={feature.title}
                    description={feature.description}
                    videoSrc={feature.videoSrc}
                    posterSrc={feature.posterSrc}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-4">
              <CarouselPrevious className="static transform-none mx-2" />
              <CarouselNext className="static transform-none mx-2" />
            </div>
          </Carousel>
        </div>
        
        {/* Desktop view: Grid */}
        <div className="hidden md:grid md:grid-cols-4 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              title={feature.title}
              description={feature.description}
              videoSrc={feature.videoSrc}
              posterSrc={feature.posterSrc}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
