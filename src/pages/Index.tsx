import { Suspense, lazy, useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Neighborhood from "@/components/Neighborhood";

// Lazy load all other components
const Features = lazy(() => import("@/components/Features"));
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
  const [initialComponentsLoaded, setInitialComponentsLoaded] = useState(false);

  useEffect(() => {
    // Set a small delay to ensure initial components are rendered
    const timer = setTimeout(() => {
      setInitialComponentsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* White space gap between Hero and Semicircle */}
      <div className="h-24" id="neighborhood-section"></div>
      
      {/* Extended background section for Neighborhood and Features */}
      <div className="relative bg-[#D3E4FD] mt-[150px]">
        <div className="absolute w-full -top-[150px] left-0 right-0">
          <div className="w-full h-[300px] rounded-t-[50%] bg-[#D3E4FD]"></div>
        </div>
        
        <div className="relative z-10">
          <Neighborhood />
          
          {/* Features and subsequent components only load after initial components */}
          {initialComponentsLoaded && (
            <>
              <Suspense fallback={<LoadingFallback />}>
                <Features />
              </Suspense>
              
              <Suspense fallback={<LoadingFallback />}>
                <Gateway />
              </Suspense>

              <Suspense fallback={<LoadingFallback />}>
                <Flora />
              </Suspense>


              <Suspense fallback={<LoadingFallback />}>
                <Birds />
              </Suspense>


              <Suspense fallback={<LoadingFallback />}>
              <VideoSection />
              </Suspense>


              <Suspense fallback={<LoadingFallback />}>
                <WaterActivities />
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
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;
