import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import HeroSectionNew from '@/components/sections/HeroSectionNew';
import CategorySection from '@/components/sections/CategorySection';
import BestSellersSection from '@/components/sections/BestSellersSection';
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import BundleOfferSection from '@/components/sections/BundleOfferSection';
import EmailCaptureSection from '@/components/sections/EmailCaptureSection';
import Footer from '@/components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Announcement Bar */}
      <AnnouncementBar />
      
      {/* Header */}
      <Header />
      
      {/* Main Content */}
      <main>
        {/* 1. Hero Section */}
        <HeroSectionNew />
        
        {/* 2. Shop by Category */}
        <CategorySection />
        
        {/* 3. Best Sellers */}
        <BestSellersSection />
        
        {/* 4. Why Choose Us */}
        <WhyChooseUsSection />
        
        {/* 5. Testimonials */}
        <TestimonialsSection />
        
        {/* 6. Bundle Offer */}
        <BundleOfferSection />
        
        {/* 7. Email Capture */}
        <EmailCaptureSection />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
