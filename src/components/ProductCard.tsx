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
      className="group relative overflow-hidden bg-gradient-card border-border hover:shadow-warm transition-all duration-300 hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {isNew && (
          <Badge variant="default" className="bg-candle-flame text-primary-foreground font-medium">
            New
          </Badge>
        )}
        {isSale && discountPercentage > 0 && (
          <Badge variant="destructive" className="font-medium">
            -{discountPercentage}%
          </Badge>
        )}
      </div>

      {/* Favorite Button */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-3 right-3 z-10 bg-background/80 backdrop-blur-sm hover:bg-background/90 opacity-0 group-hover:opacity-100 transition-all duration-300"
        onClick={handleToggleFavorite}
      >
        <Heart 
          className={`h-4 w-4 transition-colors ${
            isFavorited ? 'fill-red-500 text-red-500' : 'text-muted-foreground hover:text-red-500'
          }`} 
        />
      </Button>

      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={`${name} - ${scent} scented candle`}
          className="w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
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

      <CardContent className="p-3 sm:p-4">
        {/* Product Info */}
        <div className="mb-2 sm:mb-3">
          <div className="flex items-center justify-between mb-1 sm:mb-2">
            <span className="text-xs sm:text-sm text-muted-foreground font-medium">{scent}</span>
            <div className="flex items-center gap-1">
              <Flame className="w-3 h-3 text-candle-flame" />
              <span className="text-xs text-muted-foreground">{burnTime}</span>
            </div>
          </div>
          
          <h3 className="font-semibold text-base sm:text-lg text-foreground mb-1 group-hover:text-primary transition-colors line-clamp-1">
            {name}
          </h3>
          
          <p className="text-xs sm:text-sm text-muted-foreground mb-1 sm:mb-2">{size}</p>
          
          {description && (
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-2 sm:mb-3 line-clamp-2">
              {description}
            </p>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 sm:gap-2 mb-2 sm:mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 sm:w-4 sm:h-4 ${
                  i < Math.floor(rating)
                    ? 'fill-candle-flame text-candle-flame'
                    : 'text-muted-foreground/50'
                }`}
              />
            ))}
          </div>
          <span className="text-xs sm:text-sm text-muted-foreground">
            {rating} ({reviews})
          </span>
        </div>

        {/* Price and Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 sm:gap-2">
            <span className="text-lg sm:text-xl font-bold text-foreground">
              ${price.toFixed(2)}
            </span>
            {originalPrice && (
              <span className="text-xs sm:text-sm text-muted-foreground line-through">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          
          {/* Mobile: Always visible, Desktop: Show on hover */}
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleAddToCart}
            className="sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 hover:bg-warm-glow/30 hover:border-primary"
          >
            <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;