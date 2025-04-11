import { Suspense, lazy } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Neighborhood from "@/components/Neighborhood";
import Features from "@/components/Features";

// Lazy load components that are not immediately visible
const VideoSection = lazy(() => import("@/components/VideoSection"));
const Flora = lazy(() => import("@/components/Flora"));
const Birds = lazy(() => import("@/components/Birds"));
const WaterActivities = lazy(() => import("@/components/WaterActivities"));
const Gateway = lazy(() => import("@/components/Gateway"));
const LocationMap = lazy(() => import("@/components/LocationMap"));
const Contact = lazy(() => import("@/components/Contact"));
const Footer = lazy(() => import("@/components/Footer"));

// Loading fallback component
const LoadingFallback = () => (
  <div className="flex items-center justify-center py-12">
    <div className="animate-pulse bg-gray-200 rounded-lg h-64 w-full max-w-4xl mx-auto"></div>
  </div>
);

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
      
      {/* Lazy loaded components */}
      <Suspense fallback={<LoadingFallback />}>
        <VideoSection />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <Flora />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <Birds />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <WaterActivities />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <Gateway />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <LocationMap />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <Contact />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;
