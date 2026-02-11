import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, ShoppingCart, Star, Flame, Eye } from 'lucide-react';
import { useShoppingCart } from '@/hooks/useShoppingCart';
import { useWishlist } from '@/hooks/useWishlist';
import { toast } from '@/hooks/use-toast';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  scent: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isSale?: boolean;
  burnTime: string;
  size: string;
  description?: string;
}

const ProductCard = ({
  id,
  name,
  price,
  originalPrice,
  image,
  scent,
  rating,
  reviews,
  isNew,
  isSale,
  burnTime,
  size,
  description
}: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useShoppingCart();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist();
  const isFavorited = isInWishlist(id);

  const handleAddToCart = () => {
    addItem({
      id,
      name,
      price,
      image,
      scent,
      size,
    });
    
    toast({
      title: "Added to cart!",
      description: `${name} has been added to your cart.`,
    });
  };

  const handleToggleFavorite = () => {
    if (isFavorited) {
      removeFromWishlist(id);
      toast({
        title: "Removed from wishlist",
        description: `${name} has been removed from your wishlist.`,
      });
    } else {
      addToWishlist({
        id,
        name,
        price,
        image,
        scent,
        size,
      });
      toast({
        title: "Added to wishlist",
        description: `${name} has been added to your wishlist.`,
      });
    }
  };

  const discountPercentage = originalPrice 
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  return (
    <Card 
      className="group relative overflow-hidden bg-card border-border/30 hover:shadow-warm transition-all duration-300 hover:-translate-y-1 rounded-2xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badges - Removed for cleaner look */}

      {/* Favorite Button */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-3 right-3 z-10 bg-background/80 backdrop-blur-sm hover:bg-background/90 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full"
        onClick={handleToggleFavorite}
      >
        <Heart 
          className={`h-4 w-4 transition-colors ${
            isFavorited ? 'fill-red-500 text-red-500' : 'text-muted-foreground hover:text-red-500'
          }`} 
        />
      </Button>

      {/* Product Image */}
      <div className="relative overflow-hidden bg-gradient-to-br from-warm-glow to-background rounded-t-2xl">
        <img
          src={image}
          alt={`${name} - ${scent} scented candle`}
          className="w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Text Overlay on Image - Canymix Style */}
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="text-center max-w-[200px]">
            <h3 className="text-primary text-2xl sm:text-3xl md:text-4xl font-light mb-2 leading-tight tracking-wide">
              {name.toUpperCase()}
            </h3>
            <p className="text-primary text-xs sm:text-sm font-light opacity-90 leading-relaxed">
              {description}
            </p>
          </div>
        </div>
        
        {/* Hover Overlay with Actions - Hidden on mobile, shown on hover for desktop */}
        <div className={`absolute inset-0 bg-black/40 backdrop-blur-[1px] items-center justify-center gap-2 transition-opacity duration-300 hidden sm:flex ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <Button variant="secondary" size="sm" className="bg-background/90 hover:bg-background text-xs sm:text-sm">
            <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
            Quick View
          </Button>
          <Button variant="cart" size="sm" onClick={handleAddToCart} className="text-xs sm:text-sm">
            <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
            Add
          </Button>
        </div>
      </div>

      <CardContent className="p-4 sm:p-5">
        {/* Product Info - Simplified */}
        <div className="mb-3">
          <p className="text-xs sm:text-sm text-muted-foreground mb-1 font-light">{scent}</p>
          
          <h3 className="font-light text-base sm:text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
            {name}
          </h3>
        </div>

        {/* Price - Simplified */}
        <div className="flex items-center justify-between">
          <span className="text-lg sm:text-xl font-light text-foreground">
            ${price.toFixed(2)}
          </span>
          
          {/* Add to Cart Button */}
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleAddToCart}
            className="rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 border-border"
          >
            <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;