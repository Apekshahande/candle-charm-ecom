import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Filter } from 'lucide-react';

// Generate random products with varied data
const generateProducts = () => {
  const names = [
    'Lavender Dreams', 'Rose Bliss', 'Vanilla Comfort', 'Ocean Breeze',
    'Spiced Amber', 'Forest Pine', 'Honey Glow', 'Midnight Musk',
    'Citrus Burst', 'Sandalwood Serenity', 'Jasmine Night', 'Cinnamon Spice',
    'Eucalyptus Mint', 'Peach Paradise', 'Cedar Woods', 'Coconut Cream'
  ];
  
  const scents = ['Lavender', 'Rose', 'Vanilla', 'Fresh', 'Spice', 'Pine', 'Sweet', 'Musk', 'Citrus', 'Floral'];
  const sizes = ['8 oz', '9 oz', '10 oz', '12 oz'];
  const images = [
    'https://images.unsplash.com/photo-1602874801006-63157f053a2a?w=500',
    'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500',
    'https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=500',
    'https://images.unsplash.com/photo-1602874548267-e76f3a6c6490?w=500',
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500',
  ];

  return Array.from({ length: 16 }, (_, i) => {
    const price = Math.floor(Math.random() * 30) + 20;
    const hasDiscount = Math.random() > 0.5;
    const isNew = Math.random() > 0.7;
    
    return {
      id: `${i + 1}`,
      name: names[i % names.length],
      price: price,
      originalPrice: hasDiscount ? price + Math.floor(Math.random() * 15) + 5 : undefined,
      image: images[Math.floor(Math.random() * images.length)],
      scent: scents[Math.floor(Math.random() * scents.length)],
      rating: Number((Math.random() * 0.9 + 4.1).toFixed(1)),
      reviews: Math.floor(Math.random() * 200) + 50,
      burnTime: `${35 + Math.floor(Math.random() * 20)}-${40 + Math.floor(Math.random() * 20)} hours`,
      size: sizes[Math.floor(Math.random() * sizes.length)],
      isNew: isNew,
      isSale: hasDiscount,
    };
  });
};

const Shop = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState(generateProducts());
  const [priceRange, setPriceRange] = useState([0, 50]);
  const [selectedScent, setSelectedScent] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);

  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    setProducts(generateProducts());
    console.log('Shop page loaded with products:', products.length);
  }, [searchQuery]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = searchQuery
      ? product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.scent.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesScent = selectedScent === 'all' || product.scent.toLowerCase() === selectedScent.toLowerCase();

    return matchesSearch && matchesPrice && matchesScent;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Shop All Candles</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            {searchQuery ? `Search results for "${searchQuery}"` : 'Discover our collection of handcrafted candles'}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          <aside className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-card border border-border rounded-lg p-4 sm:p-6 lg:sticky lg:top-24">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-xl font-semibold">Filters</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setPriceRange([0, 50]);
                    setSelectedScent('all');
                    setProducts(generateProducts());
                    setShowFilters(false);
                  }}
                  className="text-xs sm:text-sm"
                >
                  Refresh
                </Button>
              </div>

              <div className="mb-4 sm:mb-6">
                <h3 className="text-sm sm:text-base font-medium mb-3 sm:mb-4">Price Range</h3>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={50}
                  step={5}
                  className="mb-2"
                />
                <div className="flex justify-between text-xs sm:text-sm text-muted-foreground">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>

              <div className="mb-4 sm:mb-6">
                <h3 className="text-sm sm:text-base font-medium mb-3 sm:mb-4">Scent</h3>
                <Select value={selectedScent} onValueChange={setSelectedScent}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Scents" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Scents</SelectItem>
                    <SelectItem value="lavender">Lavender</SelectItem>
                    <SelectItem value="rose">Rose</SelectItem>
                    <SelectItem value="vanilla">Vanilla</SelectItem>
                    <SelectItem value="fresh">Fresh</SelectItem>
                    <SelectItem value="spice">Spice</SelectItem>
                    <SelectItem value="pine">Pine</SelectItem>
                    <SelectItem value="sweet">Sweet</SelectItem>
                    <SelectItem value="musk">Musk</SelectItem>
                    <SelectItem value="citrus">Citrus</SelectItem>
                    <SelectItem value="floral">Floral</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Close button for mobile */}
              <Button
                variant="outline"
                className="w-full lg:hidden mt-4"
                onClick={() => setShowFilters(false)}
              >
                Apply Filters
              </Button>
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <p className="text-xs sm:text-sm text-muted-foreground">
                Showing {sortedProducts.length} of {products.length} products
              </p>

              <div className="flex gap-2 w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden flex-1 sm:flex-none"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg sm:text-xl text-muted-foreground mb-4">No products found</p>
                <Button onClick={() => {
                  setPriceRange([0, 50]);
                  setSelectedScent('all');
                  setProducts(generateProducts());
                }}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Shop;
