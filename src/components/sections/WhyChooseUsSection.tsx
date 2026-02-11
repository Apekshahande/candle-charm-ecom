import FeatureCard from '@/components/FeatureCard';
import { Leaf, Flame, Truck, RotateCcw } from 'lucide-react';

const WhyChooseUsSection = () => {
  const features = [
    {
      icon: Leaf,
      title: '100% Soy Wax',
      description: 'Natural, clean-burning wax that is better for you and the environment',
    },
    {
      icon: Flame,
      title: '40+ Hour Burn',
      description: 'Long-lasting fragrances that fill your space for hours on end',
    },
    {
      icon: Truck,
      title: 'Fast Shipping',
      description: 'Free delivery on orders over ₹999, shipped within 24 hours',
    },
    {
      icon: RotateCcw,
      title: 'Easy Returns',
      description: '30-day money-back guarantee if you are not completely satisfied',
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-4">
            Why Choose <span className="bg-gradient-warm bg-clip-text text-transparent">Canymix</span>
          </h2>
          <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
            Premium quality meets sustainable luxury
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="animate-warm-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <FeatureCard {...feature} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
