import Header from '@/components/Header';
import DiamondGridHero from '@/components/DiamondGridHero';
import FeaturedProducts from '@/components/FeaturedProducts';
import vanillaCandle from '@/assets/candle-vanilla.jpg';
import lavenderCandle from '@/assets/candle-lavender.jpg';
import cinnamonCandle from '@/assets/candle-cinnamon.jpg';

const Home = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <Header />
      
      {/* Decorative Product Cards - Left Side */}
      <div className="hidden xl:block fixed left-4 top-1/4 z-10 w-48 space-y-4">
        <div className="bg-gradient-to-br from-primary/80 to-primary rounded-lg p-6 shadow-warm">
          <div className="text-background text-sm font-light leading-relaxed uppercase tracking-wide">
            SMELLS LIKE<br/>
            EVEN KNOWS /<br/>
            COFFEE & GINGER<br/>
            FOREVER
          </div>
        </div>
        
        <div className="bg-card rounded-lg overflow-hidden shadow-card">
          <img src={lavenderCandle} alt="Quarter Life Crisis" className="w-full h-40 object-cover" />
          <div className="p-3 text-center">
            <p className="text-xs font-light text-muted-foreground">Quarter Life Crisis</p>
            <p className="text-sm font-light">Grapefruit & Mint</p>
          </div>
        </div>
      </div>
      
      {/* Decorative Product Cards - Right Side */}
      <div className="hidden xl:block fixed right-4 bottom-1/4 z-10 w-56 space-y-4">
        <div className="bg-card rounded-lg overflow-hidden shadow-card">
          <img src={cinnamonCandle} alt="Even Knows" className="w-full h-48 object-cover" />
        </div>
        
        <div className="bg-gradient-to-br from-accent/70 to-muted rounded-lg p-6 shadow-card">
          <div className="text-foreground text-base font-light leading-relaxed uppercase tracking-wide">
            ADULTING /<br/>
            SMELLS LIKE<br/>
            EARLY NIGHTS &<br/>
            STEADY PAYCHECKS<br/>
            FIG & CASHMERE
          </div>
        </div>
      </div>
      
      <main>
        <DiamondGridHero />
        <FeaturedProducts />
      </main>
    </div>
  );
};

export default Home;