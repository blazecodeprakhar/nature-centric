import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Neighborhood from "@/components/Neighborhood";
import Features from "@/components/Features";
import VideoSection from "@/components/VideoSection";
import Flora from "@/components/Flora";
import Birds from "@/components/Birds";
import WaterActivities from "@/components/WaterActivities";
import Gateway from "@/components/Gateway";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import LocationMap from "@/components/LocationMap";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* White space gap between Hero and Semicircle */}
      <div className="h-24" id="neighborhood-section"></div>
      
      {/* Extended background section for Neighborhood and Features */}
      <div className="relative bg-[#D3E4FD] mt-[150px]">
        {/* The semicircle background merged with extended background */}
        <div className="absolute w-full -top-[150px] left-0 right-0">
          {/* Top semicircle part */}
          <div className="w-full h-[300px] rounded-t-[50%] bg-[#D3E4FD]"></div>
          {/* bg-nature-50 */}
        </div>
        
        {/* Content positioned on top of the background */}
        <div className="relative z-10">
          <Neighborhood />
          <Features />
        </div>
      </div>
      
      {/* VideoSection with its own background */}
      <VideoSection />
      <Flora />
      <Birds />
      <WaterActivities />
      <Gateway />
      <LocationMap />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
