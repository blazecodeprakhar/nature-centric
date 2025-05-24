
import { Droplets, Fish, LifeBuoy, Waves } from "lucide-react";
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/ui/carousel";

// Sample activity images (replace with actual image URLs)
const activityImages = [
  "https://images.unsplash.com/photo-1500673922987-e212871fec22?auto=format&fit=crop&w=800&h=600",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&h=600",
  "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?auto=format&fit=crop&w=800&h=600",
  "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=800&h=600"
];

const activities = [
  {
    name: "Swimming",
    icon: <Waves className="w-10 h-10 text-river-500" />,
    description: "Enjoy a refreshing swim in the crystal clear waters of the Kundalika River.",
    imageSrc: activityImages[0]
  },
  {
    name: "River Rafting",
    icon: <LifeBuoy className="w-10 h-10 text-river-500" />,
    description: "Experience the thrill of river rafting in the gentle rapids of the Kundalika.",
    imageSrc: activityImages[1]
  },
  {
    name: "Boating",
    icon: <Droplets className="w-10 h-10 text-river-500" />,
    description: "Take a peaceful boat ride and enjoy the scenic beauty of the riverside.",
    imageSrc: activityImages[2]
  },
  {
    name: "Fishing",
    icon: <Fish className="w-10 h-10 text-river-500" />,
    description: "Try your hand at fishing and catch some local freshwater species.",
    imageSrc: activityImages[3]
  }
];

const ActivityCard = ({ name, description, imageSrc }: { name: string; description: string; imageSrc: string }) => {
  return (
    <div
      className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-[28rem] w-full flex flex-col justify-end group"
      style={{ minHeight: '28rem' }}
    >
      {/* Background image */}
      <img
        src={imageSrc}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 z-0"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent z-10" />
      {/* Text content */}
      <div className="relative z-20 p-6 text-left">
        <h3 className="text-2xl font-bold text-white mb-2 font-playfair drop-shadow-lg">{name}</h3>
        <p className="text-white text-base drop-shadow-md line-clamp-2">{description}</p>
      </div>
    </div>
  );
};

const WaterActivities = () => {
  return (
    <section className="py-20 bg-white ">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 font-playfair">
            Thrilling Water and Sports Activities
          </h2>
        </div>
        
        {/* Mobile view: Carousel */}
        <div className="md:hidden">
          <Carousel className="w-full">
            <CarouselContent>
              {activities.map((activity, index) => (
                <CarouselItem key={index} className="pl-4">
                  <ActivityCard
                    name={activity.name}
                    description={activity.description}
                    imageSrc={activity.imageSrc}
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
        
        {/* Desktop view: Grid - 4 cards in one line */}
        <div className="hidden md:grid md:grid-cols-4 gap-5 max-w-7xl mx-auto">
          {activities.map((activity, index) => (
            <ActivityCard
              key={index}
              name={activity.name}
              description={activity.description}
              imageSrc={activity.imageSrc}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WaterActivities;
