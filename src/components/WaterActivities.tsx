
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

const ActivityCard = ({ name, icon, description, imageSrc }: { name: string; icon: React.ReactNode; description: string; imageSrc: string }) => {
  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
      <div className="relative h-60 bg-gray-200 overflow-hidden">
        <img
          src={imageSrc}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {icon}
        </div>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-2xl font-bold text-gray-800 mb-3 font-playfair">{name}</h3>
        <p className="text-gray-600 flex-1">{description}</p>
      </div>
    </div>
  );
};

const WaterActivities = () => {
  return (
    <section className="py-20 bg-blue-50">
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
                    icon={activity.icon}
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
        
        {/* Desktop view: Grid */}
        <div className="hidden md:grid md:grid-cols-4 gap-6">
          {activities.map((activity, index) => (
            <ActivityCard
              key={index}
              name={activity.name}
              icon={activity.icon}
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
