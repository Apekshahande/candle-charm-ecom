import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturedProducts from '@/components/FeaturedProducts';
import { CartProvider } from '@/hooks/useShoppingCart';

const Home = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <FeaturedProducts />
        </main>
      </div>
    </CartProvider>
  );
};

export default Home;