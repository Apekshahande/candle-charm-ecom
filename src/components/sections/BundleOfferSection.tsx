import { Button } from '@/components/ui/button';
import { Gift, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import vanillaCandle from '@/assets/candle-vanilla.jpg';

const BundleOfferSection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-hero">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-card rounded-3xl overflow-hidden shadow-warm border border-border/50">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div className="p-8 lg:p-12">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
                <Gift className="w-5 h-5" />
                <span className="text-sm font-light">Limited Time Offer</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-4">
                Buy 3 Candles &<br />
                <span className="bg-gradient-warm bg-clip-text text-transparent">
                  Save 15%
                </span>
              </h2>

              <p className="text-lg text-muted-foreground font-light mb-8 max-w-xl">
                Mix and match any three candles from our collection and enjoy instant savings. 
                Perfect for gifting or creating your own signature scent collection.
              </p>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="font-light">Choose any 3 candles from our collection</span>
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="font-light">Automatic 15% discount at checkout</span>
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="font-light">Free gift wrapping included</span>
                </li>
              </ul>

              <Button
                size="lg"
                className="rounded-full bg-gradient-warm hover:shadow-warm transition-all text-primary-foreground w-full sm:w-auto"
                onClick={() => navigate('/shop')}
              >
                Shop Bundle Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            {/* Right Image */}
            <div className="relative h-full min-h-[400px] lg:min-h-[500px]">
              <img
                src={vanillaCandle}
                alt="Bundle offer"
                className="w-full h-full object-cover"
              />
              {/* Price Badge */}
              <div className="absolute top-8 left-8 bg-primary text-primary-foreground rounded-2xl p-6 shadow-warm">
                <div className="text-center">
                  <div className="text-sm font-light mb-1">Save Up To</div>
                  <div className="text-4xl font-light">15%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BundleOfferSection;
