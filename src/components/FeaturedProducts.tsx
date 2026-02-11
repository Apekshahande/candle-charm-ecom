import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProductCard from './ProductCard';
import vanillaCandle from '@/assets/candle-vanilla.jpg';
import lavenderCandle from '@/assets/candle-lavender.jpg';
import cinnamonCandle from '@/assets/candle-cinnamon.jpg';

const FeaturedProducts = () => {
  const navigate = useNavigate();
  const featuredProducts = [
    {
      id: '1',
      name: 'Quarter Life Crisis',
      price: 24.99,
      originalPrice: 29.99,
      image: vanillaCandle,
      scent: 'Grapefruit & Mint',
      rating: 4.8,
      reviews: 124,
      isNew: false,
      isSale: true,
      burnTime: '45-50 hours',
      size: '8 oz',
      description: 'Gotta let go of life & enjoy. Coffee & Ginger'
    },
    {
      id: '2',
      name: 'Even Knows',
      price: 27.99,
      image: lavenderCandle,
      scent: 'Latte & Ginger',
      rating: 4.9,
      reviews: 89,
      isNew: true,
      isSale: false,
      burnTime: '40-45 hours',
      size: '8 oz',
      description: 'Smells like even knows, coffee & ginger forever'
    },
    {
      id: '3',
      name: 'Adulting',
      price: 26.99,
      image: cinnamonCandle,
      scent: 'Early Nights',
      rating: 4.7,
      reviews: 156,
      isNew: false,
      isSale: false,
      burnTime: '50-55 hours',
      size: '8 oz',
      description: 'Smells like early nights & steady paychecks. Fig & Cashmere'
    },
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header - Simplified like Canymix */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-4 sm:mb-6 px-4 sm:px-0 text-foreground tracking-wide">
            Bestsellers
          </h2>
          
          <div className="flex justify-center mb-6">
            <Button 
              variant="outline" 
              size="sm"
              className="rounded-full border-border hover:bg-warm-glow/30 text-sm font-light"
              onClick={() => navigate('/shop')}
            >
              See All Products
            </Button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {featuredProducts.map((product, index) => (
            <div 
              key={product.id} 
              className="animate-warm-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>

        {/* View All Button - Removed for cleaner look */}
      </div>
    </section>
  );
};

export default FeaturedProducts;