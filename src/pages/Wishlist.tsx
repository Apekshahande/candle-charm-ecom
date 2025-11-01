import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, ShoppingCart, X, Sparkles } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { useWishlist } from '@/hooks/useWishlist';
import { useShoppingCart } from '@/hooks/useShoppingCart';

const Wishlist = () => {
  const navigate = useNavigate();
  const { items: wishlistItems, removeItem: removeFromWishlist } = useWishlist();
  const { addItem: addToCart } = useShoppingCart();

  const handleRemoveItem = (id: string) => {
    removeFromWishlist(id);
    toast({
      title: 'Removed from Wishlist',
      description: 'Item has been removed from your wishlist.',
    });
  };

  const handleAddToCart = (item: any) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      scent: item.scent,
      size: item.size,
    });
    toast({
      title: 'Added to Cart!',
      description: `${item.name} has been added to your cart.`,
    });
  };

  const handleAddAllToCart = () => {
    wishlistItems.forEach(item => {
      addToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        scent: item.scent,
        size: item.size,
      });
    });
    toast({
      title: 'Added to Cart!',
      description: `${wishlistItems.length} items added to your cart.`,
    });
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-16">
          <div className="text-center max-w-md mx-auto">
            <Heart className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-4">Your Wishlist is Empty</h1>
            <p className="text-muted-foreground mb-8">
              Save your favorite candles here so you can find them easily later!
            </p>
            <Button size="lg" onClick={() => navigate('/shop')}>
              Start Shopping
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Wishlist</h1>
            <p className="text-muted-foreground">
              {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved
            </p>
          </div>
          <Button
            onClick={handleAddAllToCart}
            size="lg"
            disabled={wishlistItems.length === 0}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Add All to Cart
          </Button>
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistItems.map((item) => (
            <Card key={item.id} className="border-border group relative overflow-hidden">
              <CardContent className="p-0">
                {/* Remove Button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 z-10 bg-background/80 backdrop-blur-sm hover:bg-background"
                  onClick={() => handleRemoveItem(item.id)}
                >
                  <X className="h-4 w-4" />
                </Button>

                {/* Product Image */}
                <div className="relative h-64 overflow-hidden bg-muted cursor-pointer"
                  onClick={() => navigate(`/product/${item.id}`)}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <h3 
                    className="font-semibold mb-1 cursor-pointer hover:text-primary transition-colors"
                    onClick={() => navigate(`/product/${item.id}`)}
                  >
                    {item.name}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground mb-3">
                    {item.scent} • {item.size}
                  </p>

                  {/* Price */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl font-bold">${item.price.toFixed(2)}</span>
                  </div>

                  {/* Add to Cart Button */}
                  <Button
                    className="w-full"
                    onClick={() => handleAddToCart(item)}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recommendations */}
        <div className="mt-16 bg-warm-glow/20 rounded-2xl p-8 text-center border border-border">
          <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Looking for More?</h2>
          <p className="text-muted-foreground mb-6">
            Discover more amazing candles handpicked just for you
          </p>
          <Button size="lg" variant="hero" onClick={() => navigate('/shop')}>
            Continue Shopping
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Wishlist;
