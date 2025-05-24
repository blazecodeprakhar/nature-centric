import { Star, StarHalf, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useEffect, useState } from "react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      text: "The team at Prudent Finance made my home loan process incredibly smooth. Their expert guidance and quick processing helped me secure my dream home faster than I expected.",
      name: "Rajesh Kumar",
      role: "Home Loan Customer",
      avatar: "https://randomuser.me/api/portraits/men/77.jpg",
      rating: 5
    },
    {
      text: "I needed urgent funds for my business expansion, and Prudent Finance delivered beyond my expectations. Competitive rates and minimal paperwork made all the difference.",
      name: "Priya Sharma",
      role: "Business Loan Customer",
      avatar: "https://randomuser.me/api/portraits/women/37.jpg",
      rating: 5
    },
    {
      text: "The transparency in the loan process was refreshing. No hidden charges, clear terms, and excellent customer service made financing my new car a pleasant experience.",
      name: "Amit Patel",
      role: "Auto Loan Customer",
      avatar: "https://randomuser.me/api/portraits/men/67.jpg",
      rating: 4.5
    },
    {
      text: "Getting a business loan used to be a headache, but this platform made it incredibly simple! Within 24 hours, my loan was approved, and I received the funds in my account. Thanks to their quick process, my business expansion became a reality!",
      name: "Rahul Sharma",
      role: "Small Business Owner",
      avatar: "https://randomuser.me/api/portraits/men/12.jpg",
      rating: 5
    },
    {
      text: "I got my car loan approved in just 48 hours! The interest rates were competitive, and the repayment options were flexible. Thank you, Prudent Loan Services, for making my dream of owning a car a reality!",
      name: "Rahul Sharma",
      role: "Mumbai",
      avatar: "https://randomuser.me/api/portraits/men/13.jpg",
      rating: 5
    },
    {
      text: "I refinanced my home loan with Prudent Loan Services, and it was the best financial decision. My EMIs are now lower, and I'm saving a lot on interest. The process was transparent and hassle-free.",
      name: "Anjali Verma",
      role: "Delhi",
      avatar: "https://randomuser.me/api/portraits/women/15.jpg",
      rating: 5
    },
    {
      text: "The support team was always available to answer my queries. I never felt lost during the loan process, and the documentation was minimal.",
      name: "Suresh Gupta",
      role: "Personal Loan Customer",
      avatar: "https://randomuser.me/api/portraits/men/65.jpg",
      rating: 4.5
    },
    {
      text: "Very professional and transparent service. I got my mutual fund investment queries resolved quickly and started investing with confidence.",
      name: "Pooja Mehta",
      role: "Mutual Fund Investor",
      avatar: "https://randomuser.me/api/portraits/women/22.jpg",
      rating: 5
    },
    {
      text: "They helped me prepare my CMA data for my business loan proposal. The attention to detail and personalized advice made a huge difference.",
      name: "Vikram Singh",
      role: "Entrepreneur",
      avatar: "https://randomuser.me/api/portraits/men/38.jpg",
      rating: 4
    },
    {
      text: "I was worried about hidden charges, but everything was explained upfront. The team is honest and genuinely cares about customers.",
      name: "Neha Agarwal",
      role: "Car Loan Customer",
      avatar: "https://randomuser.me/api/portraits/women/31.jpg",
      rating: 4.5
    },
    {
      text: "Their online process is so easy! I applied for a personal loan from my phone and got approval the same day.",
      name: "Amit Joshi",
      role: "Personal Loan Customer",
      avatar: "https://randomuser.me/api/portraits/men/41.jpg",
      rating: 5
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
    <section className="py-16 bg-[#060068]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white font-heading">
            Testimonials
          </h2>
          <p className="mt-2 text-neutral-200 text-sm">
            What our customers have to say about us ?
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
                  role={testimonial.role}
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
  role: string;
  avatar: string;
  rating: number;
}

function TestimonialCard({ text, name, role, avatar, rating }: TestimonialCardProps) {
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
    <div className="bg-white p-6 rounded-lg shadow-md flex flex-col justify-between min-w-[340px] max-w-[370px] h-[210px] snap-center">
      <div>
        <div className="flex items-center mb-2">
          <div className="text-amber-400 flex">
            {renderStars()}
          </div>
        </div>
        <p className="text-neutral-700 text-sm mb-5 line-clamp-4">{text}</p>
      </div>
      <div className="flex items-center mt-auto">
        <div className="w-8 h-8 bg-neutral-300 rounded-full overflow-hidden mr-3">
          <img src={avatar} alt={name} className="w-full h-full object-cover" />
        </div>
        <div>
          <span className="font-semibold text-neutral-800 text-xs">{name}</span>
          <span className="block text-xs text-neutral-500">{role}</span>
        </div>
      </div>
    </div>
  );
}