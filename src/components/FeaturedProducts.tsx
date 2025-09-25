import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import ProductCard from './ProductCard';
import vanillaCandle from '@/assets/candle-vanilla.jpg';
import lavenderCandle from '@/assets/candle-lavender.jpg';
import cinnamonCandle from '@/assets/candle-cinnamon.jpg';

const FeaturedProducts = () => {
  const featuredProducts = [
    {
      id: '1',
      name: 'Vanilla Dreams',
      price: 24.99,
      originalPrice: 29.99,
      image: vanillaCandle,
      scent: 'Vanilla Bean',
      rating: 4.8,
      reviews: 124,
      isNew: false,
      isSale: true,
      burnTime: '45-50 hours',
      size: '8 oz',
      description: 'A warm and comforting vanilla scent that creates the perfect cozy atmosphere for any space.'
    },
    {
      id: '2',
      name: 'Lavender Serenity',
      price: 27.99,
      image: lavenderCandle,
      scent: 'French Lavender',
      rating: 4.9,
      reviews: 89,
      isNew: true,
      isSale: false,
      burnTime: '40-45 hours',
      size: '8 oz',
      description: 'Pure relaxation in a candle. French lavender essential oil promotes calm and peaceful sleep.'
    },
    {
      id: '3',
      name: 'Cinnamon Spice',
      price: 26.99,
      image: cinnamonCandle,
      scent: 'Warm Cinnamon',
      rating: 4.7,
      reviews: 156,
      isNew: false,
      isSale: false,
      burnTime: '50-55 hours',
      size: '8 oz',
      description: 'Embrace the warmth of autumn with our rich cinnamon spice blend that fills your home with comfort.'
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-warm-glow/50 text-cozy-brown px-4 py-2 rounded-full mb-6 backdrop-blur-sm border border-border/50">
            <Sparkles className="w-4 h-4 text-luxury-gold animate-pulse" />
            <span className="text-sm font-medium">Customer Favorites</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-warm bg-clip-text text-transparent">
              Featured
            </span>{' '}
            <span className="text-foreground">Collection</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Discover our most loved candles, each carefully crafted with premium ingredients 
            and designed to transform your space into a sanctuary.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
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

        {/* View All Button */}
        <div className="text-center">
          <Button 
            variant="hero" 
            size="lg"
            className="group"
          >
            View All Products
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Feature Highlights */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Natural Ingredients',
              description: '100% soy wax and cotton wicks for clean burning',
              icon: '🌿'
            },
            {
              title: 'Hand-Poured',
              description: 'Each candle is carefully crafted by our artisans',
              icon: '✋'
            },
            {
              title: 'Long-Lasting',
              description: '40-60 hours of beautiful fragrance in every candle',
              icon: '⏰'
            }
          ].map((feature, index) => (
            <div 
              key={feature.title}
              className="text-center p-6 rounded-lg bg-card border border-border hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-warm-fade-in"
              style={{ animationDelay: `${(index + 3) * 0.1}s` }}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;