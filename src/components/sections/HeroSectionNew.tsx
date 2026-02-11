import { Button } from '@/components/ui/button';
import { Star, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import heroImage from '@/assets/hero-candles.jpg';

const HeroSectionNew = () => {
  const navigate = useNavigate();

  return (
    <section className="relative bg-gradient-hero py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light leading-tight mb-6">
              <span className="bg-gradient-warm bg-clip-text text-transparent">
                Transform Your Space
              </span>
              <br />
              <span className="text-foreground">
                with Premium Handcrafted Soy Candles
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-muted-foreground font-light mb-8 max-w-2xl mx-auto lg:mx-0">
              Experience clean-burning, long-lasting luxury fragrances that elevate every moment
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button
                size="lg"
                className="rounded-full bg-gradient-warm hover:shadow-warm transition-all text-primary-foreground"
                onClick={() => navigate('/shop')}
              >
                Shop Best Sellers
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-border hover:bg-warm-glow/30"
                onClick={() => navigate('/collections')}
              >
                Explore Collection
              </Button>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < 4 ? 'fill-candle-flame text-candle-flame' : 'fill-candle-flame/50 text-candle-flame/50'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground font-light">
                4.8/5 from 2,400+ customers
              </span>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-warm">
              <img
                src={heroImage}
                alt="Premium handcrafted candles"
                className="w-full h-[400px] lg:h-[600px] object-cover"
              />
              {/* Floating Badge */}
              <div className="absolute top-8 right-8 bg-background/95 backdrop-blur-sm rounded-2xl p-4 shadow-card">
                <div className="text-center">
                  <div className="text-3xl font-light text-primary mb-1">40+</div>
                  <div className="text-sm text-muted-foreground font-light">Hour Burn Time</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionNew;
