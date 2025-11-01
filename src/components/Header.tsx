import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  ShoppingCart, 
  User, 
  Heart, 
  Menu,
  X,
  Flame
} from 'lucide-react';
import { useShoppingCart } from '@/hooks/useShoppingCart';
import { useWishlist } from '@/hooks/useWishlist';
import logo from '@/assets/logo.png';

const Header = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getTotalItems } = useShoppingCart();
  const { getTotalItems: getWishlistCount } = useWishlist();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'Collections', href: '/collections' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-card">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6">
        {/* Top Bar */}
        <div className="flex items-center justify-between py-3 sm:py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 sm:space-x-3">
            <img 
              src={logo} 
              alt="Wax & Whim Logo" 
              className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 object-cover rounded-full"
            />
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-warm bg-clip-text text-transparent whitespace-nowrap">
              Wax & Whim
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-foreground hover:text-primary transition-colors font-medium relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-warm transition-all group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-1 sm:space-x-2">

            {/* Wishlist - Always visible */}
            <Button variant="ghost" size="icon" className="relative" onClick={() => navigate('/wishlist')}>
              <Heart className="h-4 w-4 sm:h-5 sm:w-5" />
              {getWishlistCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-candle-flame text-primary-foreground text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center">
                  {getWishlistCount()}
                </span>
              )}
            </Button>

            {/* Cart */}
            <Button variant="ghost" size="icon" className="relative" onClick={() => navigate('/cart')}>
              <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center animate-glow-pulse">
                  {getTotalItems()}
                </span>
              )}
            </Button>

            {/* User Account - Always visible */}
            <Button variant="ghost" size="icon" className="" onClick={() => navigate('/account')}>
              <User className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>

            {/* Role Login - Hidden on mobile, shown on tablet+ */}
            <Button variant="hero" size="sm" className="hidden sm:flex text-xs sm:text-sm" onClick={() => navigate('/roles')}>
              Roles
            </Button>

            {/* Mobile Menu Toggle */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-warm-fade-in">
            <div className="flex flex-col space-y-4">
              {/* Mobile Navigation */}
              <nav className="flex flex-col space-y-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="text-foreground hover:text-primary transition-colors font-medium py-2 px-4 rounded-md hover:bg-warm-glow/30"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              {/* Mobile Auth Actions */}
              <div className="space-y-2 pt-4 border-t border-border">
                <Button 
                  variant="hero" 
                  className="w-full" 
                  onClick={() => { navigate('/role-login'); setIsMenuOpen(false); }}
                >
                  Role-Based Login
                </Button>
                <div className="flex space-x-2">
                  <Button variant="outline" className="flex-1" onClick={() => { navigate('/login'); setIsMenuOpen(false); }}>
                    Sign In
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => { navigate('/signup'); setIsMenuOpen(false); }}>
                    Sign Up
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;