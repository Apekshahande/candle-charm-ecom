import CategoryCard from '@/components/CategoryCard';
import vanillaCandle from '@/assets/candle-vanilla.jpg';
import lavenderCandle from '@/assets/candle-lavender.jpg';
import cinnamonCandle from '@/assets/candle-cinnamon.jpg';
import heroImage from '@/assets/hero-candles.jpg';

const CategorySection = () => {
  const categories = [
    {
      title: 'Floral Scents',
      image: lavenderCandle,
      href: '/collections/floral',
    },
    {
      title: 'Warm & Spicy',
      image: cinnamonCandle,
      href: '/collections/spicy',
    },
    {
      title: 'Fresh & Clean',
      image: vanillaCandle,
      href: '/collections/fresh',
    },
    {
      title: 'Seasonal',
      image: heroImage,
      href: '/collections/seasonal',
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-4">
            Shop by <span className="bg-gradient-warm bg-clip-text text-transparent">Category</span>
          </h2>
          <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
            Discover the perfect fragrance for every mood and moment
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard
              key={category.title}
              title={category.title}
              image={category.image}
              href={category.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
