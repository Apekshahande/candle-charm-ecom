import ProductCard from '@/components/ProductCard';
import vanillaCandle from '@/assets/candle-vanilla.jpg';
import lavenderCandle from '@/assets/candle-lavender.jpg';
import cinnamonCandle from '@/assets/candle-cinnamon.jpg';

const BestSellersSection = () => {
  const bestSellers = [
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
      description: 'A warm and comforting vanilla scent'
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
      description: 'Pure relaxation in a candle'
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
      description: 'Embrace the warmth of autumn'
    },
    {
      id: '4',
      name: 'Ocean Breeze',
      price: 25.99,
      originalPrice: 31.99,
      image: vanillaCandle,
      scent: 'Sea Salt & Sage',
      rating: 4.8,
      reviews: 203,
      isNew: false,
      isSale: true,
      burnTime: '45-50 hours',
      size: '8 oz',
      description: 'Fresh coastal vibes'
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-4">
            <span className="bg-gradient-warm bg-clip-text text-transparent">Best Sellers</span>
          </h2>
          <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
            Customer favorites that transform any space into a sanctuary
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {bestSellers.map((product, index) => (
            <div
              key={product.id}
              className="animate-warm-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellersSection;
