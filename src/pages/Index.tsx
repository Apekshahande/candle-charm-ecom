import Header from '@/components/Header';
import DiamondGridHero from '@/components/DiamondGridHero';
import FeaturedProducts from '@/components/FeaturedProducts';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <DiamondGridHero />
      <FeaturedProducts />
    </div>
  );
};

export default Index;

