import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Flame, Heart, Leaf, Users } from 'lucide-react';

const About = () => {
  const navigate = useNavigate();

  const [teamData, setTeamData] = useState(() => {
    const firstNames = ['Sarah', 'Michael', 'Emily', 'James', 'Jessica', 'David'];
    const lastNames = ['Johnson', 'Chen', 'Davis', 'Wilson', 'Martinez', 'Brown'];
    const roles = [
      'Founder & Master Chandler', 'Scent Designer', 'Production Manager', 
      'Quality Specialist', 'Creative Director', 'Operations Manager'
    ];
    
    const teamImages = [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
    ];

    return Array.from({ length: 6 }, (_, i) => ({
      name: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
      role: roles[i % roles.length],
      image: teamImages[i % teamImages.length]
    }));
  });

  const [stats, setStats] = useState(() => {
    const customerCount = Math.floor(Math.random() * 40) + 10;
    const scentCount = Math.floor(Math.random() * 50) + 30;
    const yearsInBusiness = Math.floor(Math.random() * 8) + 3;
    
    return [
      { number: `${customerCount}K+`, label: 'Happy Customers' },
      { number: `${scentCount}+`, label: 'Unique Scents' },
      { number: '100%', label: 'Natural Ingredients' },
      { number: `${yearsInBusiness} Years`, label: 'In Business' },
    ];
  });

  useEffect(() => {
    const firstNames = ['Sarah', 'Michael', 'Emily', 'James', 'Jessica', 'David'];
    const lastNames = ['Johnson', 'Chen', 'Davis', 'Wilson', 'Martinez', 'Brown'];
    const roles = [
      'Founder & Master Chandler', 'Scent Designer', 'Production Manager', 
      'Quality Specialist', 'Creative Director', 'Operations Manager'
    ];
    
    const teamImages = [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
    ];

    setTeamData(Array.from({ length: 6 }, (_, i) => ({
      name: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
      role: roles[i % roles.length],
      image: teamImages[i % teamImages.length]
    })));

    const customerCount = Math.floor(Math.random() * 40) + 10;
    const scentCount = Math.floor(Math.random() * 50) + 30;
    const yearsInBusiness = Math.floor(Math.random() * 8) + 3;
    
    setStats([
      { number: `${customerCount}K+`, label: 'Happy Customers' },
      { number: `${scentCount}+`, label: 'Unique Scents' },
      { number: '100%', label: 'Natural Ingredients' },
      { number: `${yearsInBusiness} Years`, label: 'In Business' },
    ]);
  }, []);

  const values = [
    {
      icon: <Flame className="h-8 w-8 text-candle-flame" />,
      title: 'Handcrafted Quality',
      description: 'Each candle is carefully hand-poured with attention to every detail, ensuring the highest quality in every burn.',
    },
    {
      icon: <Leaf className="h-8 w-8 text-green-600" />,
      title: 'Sustainable & Natural',
      description: 'We use 100% natural soy wax, eco-friendly packaging, and sustainable practices to protect our planet.',
    },
    {
      icon: <Heart className="h-8 w-8 text-pink-600" />,
      title: 'Made with Love',
      description: 'Every candle is created with passion and care, bringing warmth and comfort to your home.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-12">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 px-4">Our Story</h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
            CandleGlow was born from a simple passion: creating moments of warmth and tranquility in everyday life. 
            What started as a hobby in a small home studio has grown into a beloved brand, hand-pouring premium candles 
            that transform spaces and create lasting memories.
          </p>
        </div>

        <div className="mb-10 sm:mb-12 md:mb-16 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1602874801006-63157f053a2a?w=1200"
            alt="CandleGlow Workshop"
            className="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-10 sm:mb-12 md:mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2">{stat.number}</div>
              <div className="text-xs sm:text-sm md:text-base text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-10 md:mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-4 sm:p-6 rounded-xl bg-card border border-border">
                <div className="inline-flex items-center justify-center mb-3 sm:mb-4">
                  {value.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3 sm:mb-4">Meet Our Team</h2>
          <p className="text-center text-sm sm:text-base text-muted-foreground mb-8 sm:mb-10 md:mb-12 max-w-2xl mx-auto px-4">
            Passionate artisans dedicated to crafting the perfect candle experience
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {teamData.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="mb-3 sm:mb-4 rounded-xl sm:rounded-2xl overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-48 sm:h-56 md:h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-sm sm:text-base text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center bg-warm-glow/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 border border-border">
          <Users className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 text-primary mx-auto mb-4 sm:mb-6" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 px-4">Join Our Journey</h2>
          <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 max-w-2xl mx-auto px-4">
            Discover candles that bring warmth, comfort, and joy to every moment of your day
          </p>
          <Button size="lg" variant="hero" onClick={() => navigate('/shop')} className="w-full sm:w-auto">
            Shop Our Collection
          </Button>
        </div>
      </main>
    </div>
  );
};

export default About;
