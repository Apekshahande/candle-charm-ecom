import { motion } from 'framer-motion';
import heroCandles from '@/assets/hero-candles.jpg';
import vanillaCandle from '@/assets/candle-vanilla.jpg';
import lavenderCandle from '@/assets/candle-lavender.jpg';
import cinnamonCandle from '@/assets/candle-cinnamon.jpg';

const DiamondGridHero = () => {
  return (
    <section className="relative min-h-[70vh] bg-background flex items-center justify-center overflow-hidden py-12 md:py-16">
      {/* Diamond Grid Layout - Horizontal */}
      <div className="container mx-auto px-4 relative">
        <div className="relative max-w-7xl mx-auto">
          
          {/* Horizontal Grid Container */}
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 lg:gap-8">
            
            {/* Diamond 1 */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex justify-center items-center"
            >
              <div className="relative w-40 h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 transform rotate-45 overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src={heroCandles} 
                  alt="Amber candles" 
                  className="absolute inset-0 w-full h-full object-cover -rotate-45 scale-150"
                />
              </div>
            </motion.div>

            {/* Diamond 2 */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center items-center"
            >
              <div className="relative w-40 h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 transform rotate-45 overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src={vanillaCandle} 
                  alt="Pillar candles" 
                  className="absolute inset-0 w-full h-full object-cover -rotate-45 scale-150"
                />
              </div>
            </motion.div>

            {/* Center Diamond with Text - Larger */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex justify-center items-center"
            >
              <div className="relative w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 transform rotate-45 overflow-hidden shadow-2xl border-8 border-white" style={{ background: 'linear-gradient(135deg, rgba(200, 180, 160, 0.95) 0%, rgba(180, 160, 140, 0.95) 100%)' }}>
                <div className="absolute inset-0 flex items-center justify-center -rotate-45">
                  <div className="text-center px-4 md:px-8">
                    <h1 className="text-white font-serif text-3xl md:text-5xl lg:text-6xl font-light tracking-[0.3em] mb-1 md:mb-2 drop-shadow-lg">
                      HOME
                    </h1>
                    <h2 className="text-white font-serif text-3xl md:text-5xl lg:text-6xl font-light tracking-[0.3em] mb-2 md:mb-4 drop-shadow-lg">
                      CANDLES
                    </h2>
                    <p className="text-white/90 font-serif italic text-lg md:text-2xl lg:text-3xl tracking-wider drop-shadow-md">
                      scents
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Diamond 4 */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex justify-center items-center"
            >
              <div className="relative w-40 h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 transform rotate-45 overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src={lavenderCandle} 
                  alt="Textured candles" 
                  className="absolute inset-0 w-full h-full object-cover -rotate-45 scale-150"
                />
              </div>
            </motion.div>

            {/* Diamond 5 */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex justify-center items-center"
            >
              <div className="relative w-40 h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 transform rotate-45 overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src={cinnamonCandle} 
                  alt="Bowl of candles" 
                  className="absolute inset-0 w-full h-full object-cover -rotate-45 scale-150"
                />
              </div>
            </motion.div>
          </div>

          {/* Social Handle - Bottom Center */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center mt-8 md:mt-12"
          >
            <p className="text-muted-foreground font-light text-sm tracking-wide">
              @reallygreatsite
            </p>
          </motion.div>
        </div>
      </div>

      {/* Decorative Border Lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-full h-px bg-border/30 transform -translate-y-1/2"></div>
      </div>
    </section>
  );
};

export default DiamondGridHero;
