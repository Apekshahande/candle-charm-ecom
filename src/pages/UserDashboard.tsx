import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/hooks/use-toast';
import {
  Package,
  ShoppingBag,
  Star,
  User,
  MapPin,
  Heart,
  Clock,
  CheckCircle,
  MessageSquare,
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  scent: string;
  size: string;
  description: string;
  stock: number;
  averageRating: number;
  totalReviews: number;
  seller: 'Admin' | 'Partner';
  sellerName: string;
}

interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

interface Order {
  id: string;
  date: string;
  status: string;
  items: number;
  total: number;
  products: string[];
}

const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [userReviews, setUserReviews] = useState<Review[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    comment: '',
  });

  useEffect(() => {
    if (!user) {
      navigate('/demo');
      return;
    }

    // Generate sample products (would come from API in production)
    const sampleProducts: Product[] = [
      {
        id: '1',
        name: 'Lavender Dreams',
        price: 29.99,
        image: 'https://images.unsplash.com/photo-1602874801006-97c2f6a0f6b0?w=400',
        category: 'Floral',
        scent: 'Lavender',
        size: '8 oz',
        description: 'Calming lavender scent perfect for relaxation',
        stock: 45,
        averageRating: 4.5,
        totalReviews: 28,
        seller: 'Admin',
        sellerName: 'Candle Charm Store',
      },
      {
        id: '2',
        name: 'Ocean Breeze',
        price: 34.99,
        image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400',
        category: 'Fresh',
        scent: 'Ocean',
        size: '12 oz',
        description: 'Fresh ocean scent that brings the seaside to your home',
        stock: 32,
        averageRating: 4.8,
        totalReviews: 42,
        seller: 'Partner',
        sellerName: 'Artisan Candles Co.',
      },
      {
        id: '3',
        name: 'Vanilla Paradise',
        price: 27.99,
        image: 'https://images.unsplash.com/photo-1598454146163-f19ce8c79a7d?w=400',
        category: 'Sweet',
        scent: 'Vanilla',
        size: '8 oz',
        description: 'Sweet vanilla aroma for a cozy atmosphere',
        stock: 58,
        averageRating: 4.3,
        totalReviews: 35,
        seller: 'Admin',
        sellerName: 'Candle Charm Store',
      },
    ];

    setProducts(sampleProducts);

    // Sample orders
    setOrders([
      {
        id: 'ORD-001',
        date: '2024-10-28',
        status: 'Delivered',
        items: 2,
        total: 64.98,
        products: ['Lavender Dreams', 'Ocean Breeze'],
      },
      {
        id: 'ORD-002',
        date: '2024-10-15',
        status: 'Delivered',
        items: 1,
        total: 27.99,
        products: ['Vanilla Paradise'],
      },
    ]);

    // Load user's existing reviews (would come from API)
    setUserReviews([]);
  }, [user, navigate]);

  const handleSubmitReview = () => {
    if (!selectedProduct) return;

    if (newReview.comment.trim().length < 10) {
      toast({
        title: 'Review Too Short',
        description: 'Please write at least 10 characters for your review.',
        variant: 'destructive',
      });
      return;
    }

    const review: Review = {
      id: Date.now().toString(),
      productId: selectedProduct.id,
      userId: user?.id || '',
      userName: user?.firstName + ' ' + user?.lastName || 'Anonymous',
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString(),
    };

    // Add review to user's reviews
    setUserReviews([...userReviews, review]);

    // Update product rating
    setProducts(products.map(p => {
      if (p.id === selectedProduct.id) {
        const totalRating = (p.averageRating * p.totalReviews) + newReview.rating;
        const newTotalReviews = p.totalReviews + 1;
        return {
          ...p,
          averageRating: totalRating / newTotalReviews,
          totalReviews: newTotalReviews,
        };
      }
      return p;
    }));

    toast({
      title: 'Review Submitted! ⭐',
      description: (
        <div className="space-y-1">
          <p><strong>Product:</strong> {selectedProduct.name}</p>
          <p><strong>Rating:</strong> {newReview.rating} stars</p>
          <p className="text-sm text-muted-foreground">Thank you for your feedback!</p>
        </div>
      ),
    });

    // Reset form
    setNewReview({ rating: 5, comment: '' });
    setIsReviewDialogOpen(false);
  };

  const hasUserReviewedProduct = (productId: string) => {
    return userReviews.some(review => review.productId === productId);
  };

  const renderStars = (rating: number, interactive: boolean = false, onRate?: (rating: number) => void) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-5 w-5 ${
              star <= rating ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'
            } ${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : ''}`}
            onClick={() => interactive && onRate && onRate(star)}
          />
        ))}
      </div>
    );
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user?.firstName}!</p>
          </div>
          <Badge variant="outline" className="flex items-center gap-2 px-4 py-2">
            <User className="h-4 w-4" />
            Customer Account
          </Badge>
        </div>

        <Tabs defaultValue="products" className="space-y-6">
          <TabsList>
            <TabsTrigger value="products">Browse Products</TabsTrigger>
            <TabsTrigger value="orders">My Orders</TabsTrigger>
            <TabsTrigger value="reviews">My Reviews</TabsTrigger>
          </TabsList>

          {/* Browse Products Tab */}
          <TabsContent value="products" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Available Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <Card key={product.id} className="overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover"
                      />
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div>
                            <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              by {product.sellerName}
                            </p>
                            <div className="flex items-center gap-2 mb-2">
                              {renderStars(Math.round(product.averageRating))}
                              <span className="text-sm text-muted-foreground">
                                {product.averageRating.toFixed(1)} ({product.totalReviews} reviews)
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <Badge variant="outline">{product.category}</Badge>
                            <p className="text-2xl font-bold text-primary">${product.price}</p>
                          </div>

                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {product.description}
                          </p>

                          <Separator />

                          <div className="flex gap-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="outline" className="flex-1" size="sm">
                                  View Details
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                  <DialogTitle>{product.name}</DialogTitle>
                                  <DialogDescription>
                                    Product details and specifications
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="grid md:grid-cols-2 gap-6">
                                  <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-64 object-cover rounded-lg"
                                  />
                                  <div className="space-y-4">
                                    <div>
                                      <p className="text-sm text-muted-foreground mb-1">Sold by</p>
                                      <p className="font-medium">{product.sellerName}</p>
                                    </div>
                                    <div>
                                      <p className="text-sm text-muted-foreground mb-1">Price</p>
                                      <p className="text-3xl font-bold text-primary">${product.price}</p>
                                    </div>
                                    <div>
                                      <p className="text-sm text-muted-foreground mb-1">Rating</p>
                                      <div className="flex items-center gap-2">
                                        {renderStars(Math.round(product.averageRating))}
                                        <span className="text-sm">
                                          {product.averageRating.toFixed(1)} ({product.totalReviews} reviews)
                                        </span>
                                      </div>
                                    </div>
                                    <div>
                                      <p className="text-sm text-muted-foreground mb-1">Details</p>
                                      <div className="space-y-1 text-sm">
                                        <p><strong>Category:</strong> {product.category}</p>
                                        <p><strong>Scent:</strong> {product.scent}</p>
                                        <p><strong>Size:</strong> {product.size}</p>
                                        <p><strong>In Stock:</strong> {product.stock} units</p>
                                      </div>
                                    </div>
                                    <div>
                                      <p className="text-sm text-muted-foreground mb-1">Description</p>
                                      <p className="text-sm">{product.description}</p>
                                    </div>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>

                            {hasUserReviewedProduct(product.id) ? (
                              <Button variant="secondary" size="sm" className="flex-1" disabled>
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Reviewed
                              </Button>
                            ) : (
                              <Button
                                size="sm"
                                className="flex-1"
                                onClick={() => {
                                  setSelectedProduct(product);
                                  setIsReviewDialogOpen(true);
                                }}
                              >
                                <Star className="h-4 w-4 mr-1" />
                                Review
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* My Orders Tab */}
          <TabsContent value="orders" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Order History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="font-semibold">{order.id}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(order.date).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge variant={order.status === 'Delivered' ? 'default' : 'secondary'}>
                          {order.status}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm">
                          <strong>Items:</strong> {order.products.join(', ')}
                        </p>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-muted-foreground">
                            {order.items} item{order.items > 1 ? 's' : ''}
                          </p>
                          <p className="font-bold text-lg">${order.total.toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* My Reviews Tab */}
          <TabsContent value="reviews" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>My Product Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                {userReviews.length === 0 ? (
                  <div className="text-center py-12">
                    <MessageSquare className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Reviews Yet</h3>
                    <p className="text-muted-foreground mb-4">
                      Start reviewing products to share your experience!
                    </p>
                    <Button onClick={() => document.querySelector<HTMLElement>('[value="products"]')?.click()}>
                      Browse Products
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userReviews.map((review) => {
                      const product = products.find(p => p.id === review.productId);
                      return (
                        <div key={review.id} className="border rounded-lg p-4">
                          <div className="flex items-start gap-4">
                            {product && (
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-20 h-20 rounded-lg object-cover"
                              />
                            )}
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h3 className="font-semibold">{product?.name}</h3>
                                <span className="text-sm text-muted-foreground">
                                  {new Date(review.date).toLocaleDateString()}
                                </span>
                              </div>
                              {renderStars(review.rating)}
                              <p className="text-sm text-muted-foreground mt-2">{review.comment}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Review Dialog */}
      <Dialog open={isReviewDialogOpen} onOpenChange={setIsReviewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Write a Review</DialogTitle>
            <DialogDescription>
              Share your experience with {selectedProduct?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="mb-2 block">Your Rating *</Label>
              {renderStars(newReview.rating, true, (rating) => setNewReview({ ...newReview, rating }))}
              <p className="text-sm text-muted-foreground mt-1">{newReview.rating} out of 5 stars</p>
            </div>
            <div>
              <Label htmlFor="review-comment">Your Review *</Label>
              <Textarea
                id="review-comment"
                placeholder="Tell us what you think about this product..."
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                rows={5}
                className="mt-2"
              />
              <p className="text-sm text-muted-foreground mt-1">
                {newReview.comment.length} characters (minimum 10)
              </p>
            </div>
            <div className="flex gap-2 pt-4">
              <Button
                onClick={handleSubmitReview}
                className="flex-1"
                disabled={newReview.comment.length < 10}
              >
                Submit Review
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setIsReviewDialogOpen(false);
                  setNewReview({ rating: 5, comment: '' });
                }}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UserDashboard;
