import { Star, StarHalf, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useEffect, useState } from "react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      text: "Sukoon River Edge really feels like home. The quiet by the Kundalika River is just perfect. It's my favorite getaway from the city, and my whole family loves coming here on weekends.",
      name: "Sanjay Kulkarni",
      avatar: "https://randomuser.me/api/portraits/men/77.jpg",
      rating: 5
    },
    {
      text: "Having my own little farm at Sukoon was always a dream. Planting mangoes and breathing in the fresh air makes me feel so calm. It's a great buy for anyone who loves nature!",
      name: "Anjali Deshmukh",
      avatar: "https://randomuser.me/api/portraits/women/37.jpg",
      rating: 5
    },
    {
      text: "We wanted a peaceful spot, and Sukoon was even better than we hoped. Being able to go boating and fishing in the river makes it extra special. I'd definitely tell others about it!",
      name: "Rajesh Patil",
      avatar: "https://randomuser.me/api/portraits/men/67.jpg",
      rating: 4.5
    },
    {
      text: "The clear property papers and how easy it is to get here from Mumbai made Sukoon an easy choice for us. It's a smart move for the future, plus we get to enjoy nature.",
      name: "Amit Shinde",
      avatar: "https://randomuser.me/api/portraits/men/12.jpg",
      rating: 5
    },
    {
      text: "The people here are great, and being surrounded by nature is so calming. It's a place where you can truly relax and feel connected to the outdoors. So glad we found Sukoon",
      name: "Vikram Raut",
      avatar: "https://randomuser.me/api/portraits/men/58.jpg",
      rating: 5
    },
    {
      text: "This place is just beautiful, it takes your breath away. Waking up to birds singing and seeing the river is pure happiness. It's more than just land, it's our own little piece of heaven.",
      name: "Priya Joshi",
      avatar: "https://randomuser.me/api/portraits/women/15.jpg",
      rating: 5
    },
    {
      text: "I love birds, and I'm so happy with all the different kinds here. I see peacocks and kingfishers all the time. Sukoon River Edge is a truly peaceful place for nature and animals.",
      name: "Meena Jadhav",
      avatar: "https://randomuser.me/api/portraits/women/84.jpg",
      rating: 4.5
    },
    {
      text: "Building our dream house here was easy. The green trees and the river make everything look perfect. It feels like we're on vacation all the time now.",
      name: "Nisha Gokhale",
      avatar: "https://randomuser.me/api/portraits/women/22.jpg",
      rating: 5
    },
    {
      text: "The many different kinds of trees, especially the fruit trees, are wonderful. It feels like living in an orchard. Sukoon River Edge is a great mix of natural beauty and a good investment.",
      name: "Ganesh Gaikwad",
      avatar: "https://randomuser.me/api/portraits/men/38.jpg",
      rating: 4
    },
    {
      text: "From gardening to just chilling by the river, Sukoon offers so much to do. It's an amazing spot for families to spend good time together, away from the busy city. So peaceful.",
      name: "Smita Chavan",
      avatar: "https://randomuser.me/api/portraits/women/31.jpg",
      rating: 4.5
    }
  ];

  const scrollRef = useRef<HTMLDivElement>(null);
  const [isMarqueeActive, setIsMarqueeActive] = useState(false);

  const handleScroll = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const scrollAmount = 380; // width of one card + gap
    if (direction === "left") {
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // --- Marquee Animation Logic ---
  const marqueeRef = useRef<number | null>(null);
  const isHovering = useRef(false);

  const startMarquee = () => {
    setIsMarqueeActive(true);
    if (!scrollRef.current) return;
    isHovering.current = true;
    marqueeStep();
  };

  const stopMarquee = () => {
    setIsMarqueeActive(false);
    isHovering.current = false;
    if (marqueeRef.current) {
      cancelAnimationFrame(marqueeRef.current);
      marqueeRef.current = null;
    }
  };

  const marqueeStep = () => {
    const container = scrollRef.current;
    if (!container || !isHovering.current) return;
    container.scrollLeft += 1.2; // Adjust speed here
    const totalWidth = container.scrollWidth / 2;

    // Check if the scroll position has reached the end
    if (container.scrollLeft >= totalWidth) {
      container.scrollLeft = 0; // Reset to the start for seamless looping
    } else if (container.scrollLeft < 0) {
      container.scrollLeft = totalWidth; // Reset to the end for seamless looping
    }
    marqueeRef.current = requestAnimationFrame(marqueeStep);
  };

  // Clean up on unmount
  useEffect(() => () => stopMarquee(), []);

  // Touch/mobile support for marquee
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    let startX = 0;
    let scrollLeft = 0;
    let isTouching = false;

    const onTouchStart = (e: TouchEvent) => {
      isTouching = true;
      startX = e.touches[0].clientX;
      scrollLeft = container.scrollLeft;
      stopMarquee(); // Pause marquee while touching
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isTouching) return;
      const dx = e.touches[0].clientX - startX;
      container.scrollLeft = scrollLeft - dx;
      // Loop logic for seamless scroll
      const totalWidth = container.scrollWidth / 2;
      if (container.scrollLeft >= totalWidth) {
        container.scrollLeft = 0; // Reset to the start for seamless looping
      } else if (container.scrollLeft < 0) {
        container.scrollLeft = totalWidth; // Reset to the end for seamless looping
      }
    };

    const onTouchEnd = () => {
      isTouching = false;
    };

    container.addEventListener("touchstart", onTouchStart, { passive: true });
    container.addEventListener("touchmove", onTouchMove, { passive: false });
    container.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      container.removeEventListener("touchstart", onTouchStart);
      container.removeEventListener("touchmove", onTouchMove);
      container.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  // Keyboard arrow support
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    stopMarquee(); // stop marquee and enable snap when using keyboard
    if (e.key === "ArrowLeft") handleScroll("left");
    if (e.key === "ArrowRight") handleScroll("right");
  };

  return (
    <section className="py-20 bg-nature-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-playfair mb-3">
            Testimonials
          </h2>
          <p className="text-gray-600 text-lg">
            What our customers have to say about us
          </p>
        </div>
        <div
          className="relative group overflow-hidden"
          tabIndex={0}
          onKeyDown={handleKeyDown}
        >
          <button
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white/80 rounded-full shadow hover:bg-white"
            onClick={() => handleScroll("left")}
            aria-label="Scroll left"
            style={{ display: 'block' }}
          >
            <ChevronLeft className="w-5 h-5 text-primary" />
          </button>
          <button
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white/80 rounded-full shadow hover:bg-white"
            onClick={() => handleScroll("right")}
            aria-label="Scroll right"
            style={{ display: 'block' }}
          >
            <ChevronRight className="w-5 h-5 text-primary" />
          </button>
          <div
            ref={scrollRef}
            className="relative w-full overflow-x-auto px-4 md:px-0 md:overflow-x-hidden"
            style={{}}
            onMouseEnter={startMarquee}
            onMouseLeave={stopMarquee}
          >
            <div
              className={
                "flex gap-8 hide-scrollbar" +
                (isMarqueeActive ? "" : " snap-x snap-mandatory")
              }
              style={{ width: 'max-content' }}
              // style={{ width: '200%', paddingLeft: 'calc(50% - 170px)', paddingRight: 'calc(50% - 170px)' }}
            >
              {testimonials.concat(testimonials).map((testimonial, index) => (
                <TestimonialCard
                  key={index}
                  text={testimonial.text}
                  name={testimonial.name}
                  avatar={testimonial.avatar}
                  rating={testimonial.rating}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .hide-scrollbar {
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none; /* IE and Edge */
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        @media (max-width: 768px) {
          .snap-x {
            scroll-snap-type: x mandatory;
          }
          .snap-center {
            scroll-snap-align: center;
          }
        }
      `}</style>
    </section>
  );
}

interface TestimonialCardProps {
  text: string;
  name: string;
  avatar: string;
  rating: number;
}

function TestimonialCard({ text, name, avatar, rating }: TestimonialCardProps) {
  // Generate star rating based on the rating value
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={`star-${i}`} className="fill-amber-400 text-amber-400" size={16} />);
    }
    if (hasHalfStar) {
      stars.push(<StarHalf key="half-star" className="fill-amber-400 text-amber-400" size={16} />);
    }
    return stars;
  };
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col justify-between min-w-[340px] max-w-[370px] h-[240px] snap-center hover:shadow-xl transition-shadow duration-300 border border-nature-100">
      <div>
        <div className="flex items-center mb-3">
          <div className="text-amber-400 flex">
            {renderStars()}
          </div>
        </div>
        <p className="text-gray-700 text-sm mb-5 line-clamp-4">{text}</p>
      </div>
      <div className="flex items-center mt-auto pt-3 border-t border-nature-100">
        <div className="w-10 h-10 bg-nature-100 rounded-full overflow-hidden mr-3 border-2 border-white shadow-sm">
          <img src={avatar} alt={name} className="w-full h-full object-cover" />
        </div>
        <div>
          <span className="font-semibold text-gray-800 text-sm">{name}</span>
        </div>
      </div>
    </div>
  );
}