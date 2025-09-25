import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import heroImage from '@/assets/hero-candles.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Luxury candles with warm ambient lighting"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-background/40" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-candle-flame rounded-full animate-flame-flicker opacity-60" />
        <div className="absolute top-40 right-20 w-1 h-1 bg-luxury-gold rounded-full animate-glow-pulse opacity-80" />
        <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-primary/40 rounded-full animate-bounce" />
        <div className="absolute top-60 right-1/3 w-2 h-2 bg-candle-flame/60 rounded-full animate-pulse" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-20 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-warm-glow/80 text-cozy-brown px-4 py-2 rounded-full mb-6 backdrop-blur-sm border border-border/50 animate-warm-fade-in">
            <Sparkles className="w-4 h-4 text-luxury-gold animate-pulse" />
            <span className="text-sm font-medium">Premium Handcrafted Candles</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-warm-fade-in">
            <span className="bg-gradient-warm bg-clip-text text-transparent">
              Illuminate
            </span>
            <br />
            <span className="text-foreground">Your Space</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed animate-warm-fade-in">
            Discover our collection of artisan candles crafted with natural soy wax, 
            premium fragrances, and sustainable materials for the perfect ambiance.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-warm-fade-in">
            <Button 
              variant="hero" 
              size="xl"
              className="group"
            >
              Shop Collection
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="xl"
              className="border-border hover:bg-warm-glow/30 hover:border-primary"
            >
              Learn Our Story
            </Button>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-4 text-sm animate-warm-fade-in">
            {['100% Natural Soy Wax', 'Hand-Poured', 'Long-Lasting Burn', 'Eco-Friendly'].map((feature, index) => (
              <span 
                key={feature}
                className="bg-card/80 backdrop-blur-sm border border-border/50 px-4 py-2 rounded-full text-muted-foreground hover:bg-warm-glow/40 hover:text-foreground transition-all cursor-default"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {feature}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;