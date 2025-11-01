import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShoppingCart, Heart, Star, Truck, Shield, Award, Minus, Plus } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

// Generate product based on ID
const generateProduct = (id: string) => {
  const names = [
    'Lavender Dreams', 'Rose Bliss', 'Vanilla Comfort', 'Ocean Breeze',
    'Spiced Amber', 'Forest Pine', 'Honey Glow', 'Midnight Musk',
    'Citrus Burst', 'Sandalwood Serenity', 'Jasmine Night', 'Cinnamon Spice'
  ];
  
  const images = [
    'https://images.unsplash.com/photo-1602874801006-63157f053a2a?w=800',
    'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800',
    'https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800',
    'https://images.unsplash.com/photo-1602874548267-e76f3a6c6490?w=800',
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800',
  ];

  const productIndex = parseInt(id) % names.length;
  const price = Math.floor(Math.random() * 30) + 20;
  const hasDiscount = Math.random() > 0.5;

  return {
    id,
    name: names[productIndex],
    price,
    originalPrice: hasDiscount ? price + Math.floor(Math.random() * 15) + 5 : undefined,
    images: [
      images[Math.floor(Math.random() * images.length)],
      images[Math.floor(Math.random() * images.length)],
      images[Math.floor(Math.random() * images.length)],
      images[Math.floor(Math.random() * images.length)],
    ],
    rating: Number((Math.random() * 0.9 + 4.1).toFixed(1)),
    reviews: Math.floor(Math.random() * 300) + 100,
    description: 'Experience the perfect blend of luxury and comfort with this handcrafted candle. Made from 100% natural soy wax and premium essential oils, each candle is carefully poured to ensure the highest quality. The clean-burning cotton wick provides an even, long-lasting burn that will fill your space with captivating fragrance.',
    scent: ['Lavender', 'Rose', 'Vanilla', 'Fresh', 'Spice', 'Citrus'][Math.floor(Math.random() * 6)],
    burnTime: `${35 + Math.floor(Math.random() * 20)}-${50 + Math.floor(Math.random() * 20)} hours`,
    size: ['8 oz', '10 oz', '12 oz'][Math.floor(Math.random() * 3)],
    inStock: Math.random() > 0.1,
    ingredients: [
      '100% Natural Soy Wax',
      'Premium Essential Oils',
      'Cotton Wick',
      'No Parabens or Phthalates',
      'Eco-Friendly Materials',
    ],
    notes: {
      top: ['Bergamot', 'Citrus', 'Fresh Mint'][Math.floor(Math.random() * 3)],
      middle: ['Lavender', 'Rose Petals', 'Jasmine'][Math.floor(Math.random() * 3)],
      base: ['Sandalwood', 'Vanilla', 'Amber'][Math.floor(Math.random() * 3)],
    },
  };
};

// Generate related products
const generateRelatedProducts = () => {
  const names = ['Lavender Dreams', 'Rose Bliss', 'Vanilla Comfort', 'Ocean Breeze'];
  const scents = ['Lavender', 'Rose', 'Vanilla', 'Fresh'];
  const images = [
    'https://images.unsplash.com/photo-1602874801006-63157f053a2a?w=400',
    'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400',
    'https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=400',
  ];

  return Array.from({ length: 4 }, (_, i) => {
    const price = Math.floor(Math.random() * 30) + 20;
    return {
      id: `${100 + i}`,
      name: names[i % names.length],
      price,
      image: images[i % images.length],
      rating: Number((Math.random() * 0.9 + 4.1).toFixed(1)),
      reviews: Math.floor(Math.random() * 200) + 50,
      scent: scents[i % scents.length],
      burnTime: `${35 + Math.floor(Math.random() * 10)}-${45 + Math.floor(Math.random() * 10)} hours`,
      size: ['8 oz', '10 oz', '12 oz'][i % 3],
    };
  });
};

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(generateProduct(id || '1'));
  const [relatedProducts, setRelatedProducts] = useState(generateRelatedProducts());
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    setProduct(generateProduct(id || '1'));
    setRelatedProducts(generateRelatedProducts());
    window.scrollTo(0, 0);
  }, [id]);

  const addToCart = () => {
    toast({
      title: 'Added to Cart!',
      description: `${quantity} x ${product.name} added to your cart.`,
    });
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast({
      title: isWishlisted ? 'Removed from Wishlist' : 'Added to Wishlist',
      description: isWishlisted
        ? `${product.name} removed from your wishlist.`
        : `${product.name} added to your wishlist.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="text-sm text-muted-foreground mb-8">
          <span className="cursor-pointer hover:text-primary" onClick={() => navigate('/')}>Home</span>
          {' / '}
          <span className="cursor-pointer hover:text-primary" onClick={() => navigate('/shop')}>Shop</span>
          {' / '}
          <span>{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div>
            {/* Main Image */}
            <div className="mb-4 rounded-2xl overflow-hidden bg-muted">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-[500px] object-cover"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <div
                  key={index}
                  className={`rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                    selectedImage === index ? 'border-primary' : 'border-transparent hover:border-border'
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-24 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(product.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
              </div>

              {/* Wishlist Button */}
              <Button
                variant="outline"
                size="icon"
                onClick={toggleWishlist}
                className={isWishlisted ? 'text-red-600 border-red-600' : ''}
              >
                <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </Button>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl font-bold">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              {product.originalPrice && (
                <span className="bg-red-600 text-white text-sm font-bold px-3 py-1 rounded">
                  SAVE {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </span>
              )}
            </div>

            {/* Product Details */}
            <div className="space-y-4 mb-6 pb-6 border-b border-border">
              <div className="flex items-center gap-4">
                <span className="text-muted-foreground">Scent:</span>
                <span className="font-medium">{product.scent}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-muted-foreground">Size:</span>
                <span className="font-medium">{product.size}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-muted-foreground">Burn Time:</span>
                <span className="font-medium">{product.burnTime}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-muted-foreground">Stock:</span>
                <span className={`font-medium ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-3">Quantity</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 border border-border rounded-lg">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-medium text-lg">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <span className="text-sm text-muted-foreground">
                  Total: ${(product.price * quantity).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              className="w-full mb-4"
              size="lg"
              onClick={addToCart}
              disabled={!product.inStock}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </Button>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <Card className="border-border">
                <CardContent className="p-4 text-center">
                  <Truck className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="text-xs font-medium">Free Shipping</p>
                  <p className="text-xs text-muted-foreground">On orders $50+</p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-4 text-center">
                  <Shield className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="text-xs font-medium">30-Day Returns</p>
                  <p className="text-xs text-muted-foreground">Money back guarantee</p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardContent className="p-4 text-center">
                  <Award className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="text-xs font-medium">Premium Quality</p>
                  <p className="text-xs text-muted-foreground">Handcrafted</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mb-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
              <TabsTrigger value="notes">Scent Notes</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-6">
              <Card className="border-border">
                <CardContent className="p-6">
                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="ingredients" className="mt-6">
              <Card className="border-border">
                <CardContent className="p-6">
                  <ul className="space-y-2">
                    {product.ingredients.map((ingredient, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <span className="text-primary">✓</span>
                        <span>{ingredient}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notes" className="mt-6">
              <Card className="border-border">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold mb-2">Top Notes</h4>
                      <p className="text-muted-foreground">{product.notes.top}</p>
                    </div>
                    <div>
                      <h4 className="font-bold mb-2">Middle Notes</h4>
                      <p className="text-muted-foreground">{product.notes.middle}</p>
                    </div>
                    <div>
                      <h4 className="font-bold mb-2">Base Notes</h4>
                      <p className="text-muted-foreground">{product.notes.base}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        <div>
          <h2 className="text-3xl font-bold mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} {...relatedProduct} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;
