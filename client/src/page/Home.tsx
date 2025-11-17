import { Footer } from "../components/Layout/Footer";
import { HeroSection } from "../components/Home/HeroSections";
import Navigation from "../components/Layout/Navigation";
import { DiscoverEventsSection } from "../components/Home/DiscoverEventsSection";
import { SponsorLogoSection } from "../components/Home/SponsorLogoSection";

export const Home = (): JSX.Element => {
  return (
    <div className="bg-black flex flex-col w-full min-h-screen">
      <Navigation />
      
      {/* Main Content Sections */}
      <main className="flex flex-col w-full">
        {/* 1. Hero Section */}
        <HeroSection />
        
        {/* 2. Discover Upcoming Events */}
        <DiscoverEventsSection />
        
     
        
        {/* 4. Sponsor Logo Section */}
        {/* <SponsorLogoSection /> */}
        
        {/* 5. Footer */}
        <Footer />
      </main>
    </div>
  );
};
