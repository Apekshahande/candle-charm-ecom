import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const generateCollections = () => {
  const collectionNames = [
    'Summer Vibes', 'Cozy Nights', 'Luxe Collection', 'Nature Inspired',
    'Wellness', 'Limited Edition', 'Romance Collection', 'Fresh Start',
    'Midnight Dreams'
  ];
  
  const descriptions = [
    'Light, fresh scents perfect for warm days',
    'Warm and comforting fragrances for relaxation',
    'Premium scents with sophisticated notes',
    'Earthy and botanical scents from nature',
    'Calming scents for meditation and mindfulness',
    'Exclusive seasonal and special edition candles',
    'Romantic and sensual fragrances',
    'Energizing scents to start your day',
    'Deep, mysterious evening aromas'
  ];

  const scentOptions = [
    'Lavender', 'Rose', 'Vanilla', 'Citrus', 'Sandalwood', 'Jasmine',
    'Ocean Breeze', 'Pine', 'Amber', 'Coconut', 'Mint', 'Cedar'
  ];

  const images = [
    'https://images.unsplash.com/photo-1602874801006-63157f053a2a?w=800',
    'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800',
    'https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800',
    'https://images.unsplash.com/photo-1602874548267-e76f3a6c6490?w=800',
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800',
  ];

  return Array.from({ length: 9 }, (_, i) => {
    const randomScents = Array.from({ length: 3 }, () => 
      scentOptions[Math.floor(Math.random() * scentOptions.length)]
    );

    return {
      id: `${i + 1}`,
      name: collectionNames[i % collectionNames.length],
      description: descriptions[i % descriptions.length],
      count: Math.floor(Math.random() * 20) + 5,
      featured: randomScents,
      image: images[Math.floor(Math.random() * images.length)],
    };
  });
};

const Collections = () => {
  const navigate = useNavigate();
  const [collections, setCollections] = useState(generateCollections());

  useEffect(() => {
    setCollections(generateCollections());
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Collections</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Curated collections of handcrafted candles, each telling its own story through carefully selected scents
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <div
              key={collection.id}
              className="group relative overflow-hidden rounded-xl bg-card border border-border hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => navigate('/shop')}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                  {collection.count} Candles
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {collection.name}
                </h3>
                <p className="text-muted-foreground mb-4">{collection.description}</p>

                <div className="mb-4">
                  <p className="text-sm font-medium mb-2">Featured Scents:</p>
                  <div className="flex flex-wrap gap-2">
                    {collection.featured.map((scent, index) => (
                      <span
                        key={index}
                        className="text-xs bg-warm-glow/30 px-2 py-1 rounded-full"
                      >
                        {scent}
                      </span>
                    ))}
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate('/shop');
                  }}
                >
                  View Collection
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center bg-warm-glow/20 rounded-2xl p-12 border border-border">
          <h2 className="text-3xl font-bold mb-4">Can't Decide?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Explore all our candles and find the perfect scent for every mood and moment
          </p>
          <Button size="lg" variant="hero" onClick={() => navigate('/shop')}>
            Shop All Candles
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Collections;
