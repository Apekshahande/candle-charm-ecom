import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import heroImage from '@/assets/hero-candles.jpg';
import botanicalLeaf from '@/assets/botanical-leaf.svg';

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-[600px] sm:min-h-[700px] md:min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero py-16 sm:py-20 md:py-0">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Luxury candles with warm ambient lighting"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/80 to-warm-glow/40" />
      </div>

      {/* Botanical Leaf Decorations */}
      <div className="absolute top-10 left-8 w-24 h-36 opacity-40 hidden md:block z-10 pointer-events-none">
        <img src={botanicalLeaf} alt="" className="w-full h-full" />
      </div>
      <div className="absolute bottom-20 right-12 w-20 h-30 opacity-30 hidden md:block z-10 pointer-events-none transform rotate-45">
        <img src={botanicalLeaf} alt="" className="w-full h-full" />
      </div>

      {/* Floating Particles - Hidden on mobile for performance */}
      <div className="absolute inset-0 z-10 pointer-events-none hidden sm:block">
        <div className="absolute top-20 left-10 w-2 h-2 bg-candle-flame rounded-full animate-flame-flicker opacity-60" />
        <div className="absolute top-40 right-20 w-1 h-1 bg-luxury-gold rounded-full animate-glow-pulse opacity-80" />
        <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-primary/40 rounded-full animate-bounce" />
        <div className="absolute top-60 right-1/3 w-2 h-2 bg-candle-flame/60 rounded-full animate-pulse" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-20 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-warm-glow/80 text-cozy-brown px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6 backdrop-blur-sm border border-border/50 animate-warm-fade-in">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-luxury-gold animate-pulse" />
            <span className="text-xs sm:text-sm font-medium">Premium Handcrafted Candles</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light mb-4 sm:mb-6 leading-tight animate-warm-fade-in px-4 sm:px-0 tracking-wide">
            <span className="bg-gradient-warm bg-clip-text text-transparent font-normal">
              Make The Holidays
            </span>
            <br />
            <span className="text-foreground font-light">A Little Extra.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed animate-warm-fade-in px-4 sm:px-6 font-light">
            Spread the joy and those a little magic.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12 animate-warm-fade-in px-4 sm:px-0">
            <Button 
              variant="hero" 
              size="xl"
              className="group w-full sm:w-auto rounded-full bg-gradient-warm hover:shadow-warm transition-all"
              onClick={() => navigate('/shop')}
            >
              Shop Now
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Feature Pills - Removed for cleaner look */}
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;