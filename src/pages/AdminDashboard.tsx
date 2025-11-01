import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Header from '@/components/Header';
import { toast } from '@/hooks/use-toast';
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
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Users,
  Package,
  DollarSign,
  TrendingUp,
  ShoppingCart,
  AlertCircle,
  CheckCircle,
  Clock,
  BarChart3,
  Settings,
  Shield,
  MapPin,
  Phone,
  Mail,
  Truck,
  Upload,
  Image as ImageIcon,
  Link as LinkIcon,
  Trash2,
} from 'lucide-react';

interface DashboardStats {
  totalUsers: number;
  totalOrders: number;
  revenue: number;
  growthRate: number;
  pendingOrders: number;
  completedOrders: number;
  lowStockItems: number;
}

interface RecentOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  amount: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  date: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
}

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  sold: number;
  revenue: number;
  scent: string;
  size: string;
  burnTime: string;
  category: string;
  status: 'active' | 'inactive' | 'out-of-stock' | 'unavailable';
  image: string;
  description: string;
}

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);
  const [topProducts, setTopProducts] = useState<Product[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<RecentOrder | null>(null);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | 'available' | 'sold-out' | 'unavailable'>('all');
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    stock: '',
    scent: '',
    size: '8 oz',
    category: 'Floral',
    description: '',
    image: '',
  });
  const [imageUploadMethod, setImageUploadMethod] = useState<'url' | 'upload'>('url');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }

    // Generate random admin dashboard data
    const generateStats = (): DashboardStats => ({
      totalUsers: Math.floor(Math.random() * 5000) + 1000,
      totalOrders: Math.floor(Math.random() * 2000) + 500,
      revenue: Math.floor(Math.random() * 100000) + 50000,
      growthRate: Math.floor(Math.random() * 30) + 10,
      pendingOrders: Math.floor(Math.random() * 50) + 10,
      completedOrders: Math.floor(Math.random() * 1000) + 400,
      lowStockItems: Math.floor(Math.random() * 15) + 3,
    });

    const generateOrders = (): RecentOrder[] => {
      const statuses: Array<'pending' | 'processing' | 'completed' | 'cancelled'> = [
        'pending',
        'processing',
        'completed',
        'cancelled',
      ];
      const names = [
        'John Smith',
        'Sarah Johnson',
        'Michael Brown',
        'Emily Davis',
        'David Wilson',
        'Jessica Martinez',
        'Robert Taylor',
        'Jennifer Anderson',
      ];
      const streets = [
        '123 Main Street',
        '456 Oak Avenue',
        '789 Pine Road',
        '321 Elm Boulevard',
        '654 Maple Drive',
        '987 Cedar Lane',
        '147 Birch Court',
        '258 Willow Way',
      ];
      const cities = [
        'New York',
        'Los Angeles',
        'Chicago',
        'Houston',
        'Phoenix',
        'Philadelphia',
        'San Antonio',
        'San Diego',
      ];
      const states = ['NY', 'CA', 'IL', 'TX', 'AZ', 'PA', 'TX', 'CA'];
      const products = [
        'Lavender Dreams',
        'Rose Bliss',
        'Ocean Breeze',
        'Vanilla Comfort',
        'Citrus Burst',
        'Pine Forest',
      ];

      return Array.from({ length: 8 }, (_, i) => {
        const name = names[i];
        const itemCount = Math.floor(Math.random() * 3) + 1;
        const items = Array.from({ length: itemCount }, () => {
          const price = Math.floor(Math.random() * 40) + 20;
          const quantity = Math.floor(Math.random() * 3) + 1;
          return {
            name: products[Math.floor(Math.random() * products.length)],
            quantity,
            price,
          };
        });
        const amount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

        return {
          id: `ORD-${Math.floor(Math.random() * 90000) + 10000}`,
          customerName: name,
          customerEmail: name.toLowerCase().replace(' ', '.') + '@email.com',
          customerPhone: `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
          amount,
          status: 'pending' as const, // All orders start as pending by default
          date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
          shippingAddress: {
            street: streets[i],
            city: cities[i],
            state: states[i],
            zipCode: `${Math.floor(Math.random() * 90000) + 10000}`,
            country: 'United States',
          },
          items,
        };
      });
    };

    const generateProducts = (): Product[] => {
      const productData = [
        { name: 'Lavender Dreams', scent: 'Lavender', category: 'Floral', description: 'Calming lavender scent perfect for relaxation' },
        { name: 'Rose Bliss', scent: 'Rose', category: 'Floral', description: 'Romantic rose fragrance for special moments' },
        { name: 'Ocean Breeze', scent: 'Fresh', category: 'Fresh', description: 'Refreshing ocean-inspired aroma' },
        { name: 'Vanilla Comfort', scent: 'Vanilla', category: 'Sweet', description: 'Warm and cozy vanilla scent' },
        { name: 'Citrus Burst', scent: 'Citrus', category: 'Fresh', description: 'Energizing citrus blend' },
        { name: 'Pine Forest', scent: 'Woodsy', category: 'Woodsy', description: 'Earthy pine forest fragrance' },
        { name: 'Jasmine Night', scent: 'Jasmine', category: 'Floral', description: 'Exotic jasmine evening scent' },
        { name: 'Cinnamon Spice', scent: 'Spice', category: 'Spicy', description: 'Warm cinnamon spice blend' },
      ];

      const sizes = ['8 oz', '12 oz', '16 oz'];
      const burnTimes = ['40-45 hours', '60-65 hours', '80-90 hours'];
      const images = [
        'https://images.unsplash.com/photo-1602874801006-63157f053a2a?w=400',
        'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400',
        'https://images.unsplash.com/photo-1608181836441-a35c6c5b9c1f?w=400',
        'https://images.unsplash.com/photo-1603006905362-4b2d4e4e2f6e?w=400',
        'https://images.unsplash.com/photo-1602874801006-63157f053a2a?w=400',
        'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400',
        'https://images.unsplash.com/photo-1608181836441-a35c6c5b9c1f?w=400',
        'https://images.unsplash.com/photo-1603006905362-4b2d4e4e2f6e?w=400',
      ];

      return productData.map((product, i) => {
        const sizeIndex = Math.floor(Math.random() * sizes.length);
        const stock = Math.floor(Math.random() * 100) + 10;
        const sold = Math.floor(Math.random() * 500) + 50;
        const price = 25 + (sizeIndex * 10) + Math.floor(Math.random() * 10);
        
        return {
          id: `prod-${i + 1}`,
          name: product.name,
          price,
          stock,
          sold,
          revenue: sold * price,
          scent: product.scent,
          size: sizes[sizeIndex],
          burnTime: burnTimes[sizeIndex],
          category: product.category,
          status: stock > 20 ? 'active' : stock > 0 ? 'active' : 'out-of-stock',
          image: images[i],
          description: product.description,
        };
      });
    };

    setStats(generateStats());
    setRecentOrders(generateOrders());
    setTopProducts(generateProducts());
  }, [user, navigate]);

  if (!stats) {
    return <div>Loading...</div>;
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/10 text-green-600 border-green-200';
      case 'processing':
        return 'bg-blue-500/10 text-blue-600 border-blue-200';
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-600 border-yellow-200';
      case 'cancelled':
        return 'bg-red-500/10 text-red-600 border-red-200';
      default:
        return 'bg-gray-500/10 text-gray-600 border-gray-200';
    }
  };

  const handleMarkAsShipped = (order: RecentOrder) => {
    // Simulate marking order as shipped
    toast({
      title: 'Order Marked as Shipped! 📦',
      description: `Order ${order.id} has been marked as shipped. Tracking details sent to ${order.customerEmail}`,
    });

    // Update order status in state
    setRecentOrders((prevOrders) =>
      prevOrders.map((o) =>
        o.id === order.id ? { ...o, status: 'processing' as const } : o
      )
    );

    // Simulate sending shipping notification
    setTimeout(() => {
      toast({
        title: 'Shipping Email Sent ✅',
        description: `Shipping confirmation email sent to ${order.customerName}`,
      });
    }, 1500);
  };

  const handleEmailCustomer = (order: RecentOrder) => {
    // Simulate sending email to customer
    toast({
      title: 'Sending Email... 📧',
      description: `Composing email to ${order.customerEmail}`,
    });

    setTimeout(() => {
      toast({
        title: 'Email Sent Successfully! ✅',
        description: (
          <div className="space-y-1">
            <p><strong>To:</strong> {order.customerEmail}</p>
            <p><strong>Subject:</strong> Order Update - {order.id}</p>
            <p><strong>Content:</strong> Order status and tracking information</p>
          </div>
        ),
      });
    }, 1500);
  };

  const handlePrintShippingLabel = (order: RecentOrder) => {
    toast({
      title: 'Generating Shipping Label... 🖨️',
      description: 'Preparing label for printing',
    });

    setTimeout(() => {
      toast({
        title: 'Shipping Label Ready! ✅',
        description: (
          <div className="space-y-1">
            <p><strong>Order:</strong> {order.id}</p>
            <p><strong>Ship to:</strong> {order.customerName}</p>
            <p><strong>Address:</strong> {order.shippingAddress.street}, {order.shippingAddress.city}</p>
            <p className="text-xs text-muted-foreground mt-2">Label would be sent to default printer</p>
          </div>
        ),
      });
    }, 1000);
  };

  const handleStatusChange = (orderId: string, newStatus: 'pending' | 'processing' | 'completed' | 'cancelled') => {
    // Update order status in state
    setRecentOrders((prevOrders) =>
      prevOrders.map((o) =>
        o.id === orderId ? { ...o, status: newStatus } : o
      )
    );

    // Get status emoji
    const statusEmoji = {
      pending: '⏳',
      processing: '📦',
      completed: '✅',
      cancelled: '❌',
    }[newStatus];

    // Get status message
    const statusMessage = {
      pending: 'Order is now pending confirmation',
      processing: 'Order is being processed and prepared for shipping',
      completed: 'Order has been completed and delivered',
      cancelled: 'Order has been cancelled',
    }[newStatus];

    toast({
      title: `Status Updated ${statusEmoji}`,
      description: (
        <div className="space-y-1">
          <p><strong>Order:</strong> {orderId}</p>
          <p><strong>New Status:</strong> {newStatus.charAt(0).toUpperCase() + newStatus.slice(1)}</p>
          <p className="text-sm text-muted-foreground">{statusMessage}</p>
        </div>
      ),
    });

    // If status changed to completed, show additional success message
    if (newStatus === 'completed') {
      setTimeout(() => {
        toast({
          title: 'Customer Notified 📧',
          description: 'Delivery confirmation email sent to customer',
        });
      }, 1500);
    }

    // If status changed to cancelled, show cancellation notification
    if (newStatus === 'cancelled') {
      setTimeout(() => {
        toast({
          title: 'Cancellation Processed 📧',
          description: 'Cancellation notification sent to customer',
        });
      }, 1500);
    }
  };

  const handleAddProduct = () => {
    // Validate form
    if (!newProduct.name || !newProduct.price || !newProduct.stock || !newProduct.scent || !newProduct.description) {
      toast({
        title: 'Validation Error ❌',
        description: 'Please fill in all required fields',
        variant: 'destructive',
      });
      return;
    }

    const burnTimes = {
      '8 oz': '40-45 hours',
      '12 oz': '60-65 hours',
      '16 oz': '80-90 hours',
    };

    // Create new product object
    const productToAdd: Product = {
      id: `prod-${Date.now()}`,
      name: newProduct.name,
      price: parseFloat(newProduct.price),
      stock: parseInt(newProduct.stock),
      sold: 0,
      revenue: 0,
      scent: newProduct.scent,
      size: newProduct.size,
      burnTime: burnTimes[newProduct.size as keyof typeof burnTimes],
      category: newProduct.category,
      status: 'active',
      image: newProduct.image || 'https://images.unsplash.com/photo-1602874801006-63157f053a2a?w=400',
      description: newProduct.description,
    };

    // Add to products list
    setTopProducts([productToAdd, ...topProducts]);

    // Show success message
    toast({
      title: 'Product Added Successfully! ✅',
      description: (
        <div className="space-y-1">
          <p><strong>Name:</strong> {productToAdd.name}</p>
          <p><strong>Price:</strong> ${productToAdd.price}</p>
          <p><strong>Stock:</strong> {productToAdd.stock} units</p>
        </div>
      ),
    });

    // Reset form and close dialog
    setNewProduct({
      name: '',
      price: '',
      stock: '',
      scent: '',
      size: '8 oz',
      category: 'Floral',
      description: '',
      image: '',
    });
    setImageUploadMethod('url');
    setIsAddProductOpen(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast({
          title: 'Invalid File Type ❌',
          description: 'Please upload an image file (JPG, PNG, GIF, etc.)',
          variant: 'destructive',
        });
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: 'File Too Large ❌',
          description: 'Please upload an image smaller than 5MB',
          variant: 'destructive',
        });
        return;
      }

      // Convert to base64 for preview (in production, upload to cloud storage)
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProduct({ ...newProduct, image: reader.result as string });
        toast({
          title: 'Image Uploaded! ✅',
          description: `${file.name} (${(file.size / 1024).toFixed(1)} KB)`,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdateStock = (productId: string, newStock: number, operation: 'set' | 'add' | 'subtract') => {
    setTopProducts((prevProducts) =>
      prevProducts.map((product) => {
        if (product.id === productId) {
          let updatedStock = newStock;
          
          if (operation === 'add') {
            updatedStock = product.stock + newStock;
          } else if (operation === 'subtract') {
            updatedStock = Math.max(0, product.stock - newStock);
          }

          // Update product status based on new stock
          const newStatus = updatedStock === 0 ? 'out-of-stock' : 'active';

          toast({
            title: updatedStock === 0 ? '🚫 Product Sold Out!' : 'Stock Updated! 📦',
            description: (
              <div className="space-y-1">
                <p><strong>Product:</strong> {product.name}</p>
                <p><strong>Previous Stock:</strong> {product.stock} units</p>
                <p><strong>New Stock:</strong> {updatedStock === 0 ? 'SOLD OUT' : `${updatedStock} units`}</p>
                {updatedStock === 0 && (
                  <p className="text-red-600 text-sm font-bold">⚠️ Product is now SOLD OUT - Add stock to make available</p>
                )}
                {updatedStock < 20 && updatedStock > 0 && (
                  <p className="text-yellow-600 text-sm">⚠️ Low stock warning</p>
                )}
              </div>
            ),
            variant: updatedStock === 0 ? 'destructive' : 'default',
          });

          return { ...product, stock: updatedStock, status: newStatus };
        }
        return product;
      })
    );
  };

  const handleQuickStockUpdate = (productId: string, adjustment: number) => {
    handleUpdateStock(productId, adjustment, adjustment > 0 ? 'add' : 'subtract');
  };

  const handleToggleAvailability = (productId: string) => {
    setTopProducts((prevProducts) =>
      prevProducts.map((product) => {
        if (product.id === productId) {
          const newStatus = product.status === 'active' ? 'unavailable' : 'active';
          
          toast({
            title: newStatus === 'active' ? 'Product Available! ✅' : 'Product Marked Unavailable! ⚠️',
            description: (
              <div className="space-y-1">
                <p><strong>Product:</strong> {product.name}</p>
                <p><strong>Status:</strong> {newStatus === 'active' ? 'Now available for purchase' : 'Temporarily unavailable'}</p>
                {newStatus === 'unavailable' && (
                  <p className="text-sm text-muted-foreground">Customers won't be able to purchase this item</p>
                )}
              </div>
            ),
          });

          return { ...product, status: newStatus };
        }
        return product;
      })
    );
  };

  const handleDeleteProduct = (productId: string, productName: string) => {
    // Confirm deletion
    const confirmed = window.confirm(
      `Are you sure you want to delete "${productName}"?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    // Remove product from state
    setTopProducts((prevProducts) => 
      prevProducts.filter((product) => product.id !== productId)
    );

    // Show success notification
    toast({
      title: 'Product Deleted! 🗑️',
      description: (
        <div className="space-y-1">
          <p><strong>Product:</strong> {productName}</p>
          <p className="text-sm text-muted-foreground">The product has been permanently removed from your catalog</p>
        </div>
      ),
    });

    // Update stats (reduce total products count)
    if (stats) {
      setStats({
        ...stats,
        // Additional stats updates can be added here
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2">Admin Dashboard</h1>
            <p className="text-sm sm:text-base text-muted-foreground">Welcome back, {user?.firstName}!</p>
          </div>
          <Badge variant="outline" className="flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm">
            <Shield className="h-3 w-3 sm:h-4 sm:w-4" />
            Admin Access
          </Badge>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Users
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">
                +{Math.floor(Math.random() * 100)} this month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Orders
              </CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalOrders.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats.pendingOrders} pending
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Revenue
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.revenue.toLocaleString()}</div>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +{stats.growthRate}% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Low Stock Alert
              </CardTitle>
              <AlertCircle className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-500">{stats.lowStockItems}</div>
              <p className="text-xs text-muted-foreground mt-1">Items need restock</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="orders" className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full grid-cols-3 h-auto">
            <TabsTrigger value="orders" className="text-xs sm:text-sm">Recent Orders</TabsTrigger>
            <TabsTrigger value="products" className="text-xs sm:text-sm">Top Products</TabsTrigger>
            <TabsTrigger value="analytics" className="text-xs sm:text-sm">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            order.status === 'completed'
                              ? 'bg-green-100'
                              : order.status === 'processing'
                              ? 'bg-blue-100'
                              : order.status === 'pending'
                              ? 'bg-yellow-100'
                              : 'bg-red-100'
                          }`}
                        >
                          {order.status === 'completed' ? (
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          ) : order.status === 'processing' ? (
                            <Package className="h-5 w-5 text-blue-600" />
                          ) : order.status === 'pending' ? (
                            <Clock className="h-5 w-5 text-yellow-600" />
                          ) : (
                            <AlertCircle className="h-5 w-5 text-red-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{order.id}</p>
                          <p className="text-sm text-muted-foreground">{order.customerName}</p>
                        </div>
                      </div>
                      <div className="text-right flex items-center gap-3">
                        <div>
                          <p className="font-medium">${order.amount.toFixed(2)}</p>
                          <p className="text-sm text-muted-foreground">{order.date}</p>
                        </div>
                        <Select
                          value={order.status}
                          onValueChange={(value) =>
                            handleStatusChange(order.id, value as 'pending' | 'processing' | 'completed' | 'cancelled')
                          }
                        >
                          <SelectTrigger className="w-[140px] h-9">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">
                              <div className="flex items-center gap-2">
                                <Clock className="h-3 w-3 text-yellow-600" />
                                <span>Pending</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="processing">
                              <div className="flex items-center gap-2">
                                <Package className="h-3 w-3 text-blue-600" />
                                <span>Processing</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="completed">
                              <div className="flex items-center gap-2">
                                <CheckCircle className="h-3 w-3 text-green-600" />
                                <span>Completed</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="cancelled">
                              <div className="flex items-center gap-2">
                                <AlertCircle className="h-3 w-3 text-red-600" />
                                <span>Cancelled</span>
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => setSelectedOrder(order)}>
                              <Truck className="h-4 w-4 mr-2" />
                              View Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                <Package className="h-5 w-5" />
                                Order Details - {order.id}
                              </DialogTitle>
                              <DialogDescription>
                                Complete order information and shipping details
                              </DialogDescription>
                            </DialogHeader>

                            <div className="space-y-6 mt-4">
                              {/* Customer Information */}
                              <div>
                                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                                  <Users className="h-4 w-4" />
                                  Customer Information
                                </h3>
                                <div className="bg-muted p-4 rounded-lg space-y-2">
                                  <div className="flex items-center gap-2">
                                    <p className="font-medium">Name:</p>
                                    <p className="text-muted-foreground">{order.customerName}</p>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Mail className="h-4 w-4 text-muted-foreground" />
                                    <p className="text-muted-foreground">{order.customerEmail}</p>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Phone className="h-4 w-4 text-muted-foreground" />
                                    <p className="text-muted-foreground">{order.customerPhone}</p>
                                  </div>
                                </div>
                              </div>

                              <Separator />

                              {/* Shipping Address */}
                              <div>
                                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                                  <MapPin className="h-4 w-4" />
                                  Shipping Address
                                </h3>
                                <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border-2 border-blue-200 dark:border-blue-800">
                                  <div className="space-y-1">
                                    <p className="font-medium">{order.customerName}</p>
                                    <p className="text-sm">{order.shippingAddress.street}</p>
                                    <p className="text-sm">
                                      {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                                      {order.shippingAddress.zipCode}
                                    </p>
                                    <p className="text-sm">{order.shippingAddress.country}</p>
                                  </div>
                                  <Button 
                                    className="w-full mt-4" 
                                    size="sm"
                                    onClick={() => handlePrintShippingLabel(order)}
                                  >
                                    <Truck className="h-4 w-4 mr-2" />
                                    Print Shipping Label
                                  </Button>
                                </div>
                              </div>

                              <Separator />

                              {/* Order Items */}
                              <div>
                                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                                  <ShoppingCart className="h-4 w-4" />
                                  Order Items
                                </h3>
                                <div className="space-y-3">
                                  {order.items.map((item, idx) => (
                                    <div
                                      key={idx}
                                      className="flex items-center justify-between p-3 border rounded-lg"
                                    >
                                      <div>
                                        <p className="font-medium">{item.name}</p>
                                        <p className="text-sm text-muted-foreground">
                                          Quantity: {item.quantity}
                                        </p>
                                      </div>
                                      <p className="font-medium">
                                        ${(item.price * item.quantity).toFixed(2)}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <Separator />

                              {/* Order Summary */}
                              <div>
                                <h3 className="font-semibold text-lg mb-3">Order Summary</h3>
                                <div className="space-y-2">
                                  <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Order Date:</span>
                                    <span>{order.date}</span>
                                  </div>
                                  <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Status:</span>
                                    <Select
                                      value={order.status}
                                      onValueChange={(value) =>
                                        handleStatusChange(order.id, value as 'pending' | 'processing' | 'completed' | 'cancelled')
                                      }
                                    >
                                      <SelectTrigger className="w-[180px] h-8">
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="pending">
                                          <div className="flex items-center gap-2">
                                            <Clock className="h-4 w-4 text-yellow-600" />
                                            <span>Pending</span>
                                          </div>
                                        </SelectItem>
                                        <SelectItem value="processing">
                                          <div className="flex items-center gap-2">
                                            <Package className="h-4 w-4 text-blue-600" />
                                            <span>Processing</span>
                                          </div>
                                        </SelectItem>
                                        <SelectItem value="completed">
                                          <div className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-600" />
                                            <span>Completed</span>
                                          </div>
                                        </SelectItem>
                                        <SelectItem value="cancelled">
                                          <div className="flex items-center gap-2">
                                            <AlertCircle className="h-4 w-4 text-red-600" />
                                            <span>Cancelled</span>
                                          </div>
                                        </SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Subtotal:</span>
                                    <span>${order.amount.toFixed(2)}</span>
                                  </div>
                                  <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Shipping:</span>
                                    <span>$5.99</span>
                                  </div>
                                  <Separator className="my-2" />
                                  <div className="flex justify-between font-bold text-lg">
                                    <span>Total:</span>
                                    <span>${(order.amount + 5.99).toFixed(2)}</span>
                                  </div>
                                </div>
                              </div>

                              {/* Action Buttons */}
                              <div className="flex gap-2">
                                <Button 
                                  className="flex-1"
                                  onClick={() => handleMarkAsShipped(order)}
                                >
                                  <CheckCircle className="h-4 w-4 mr-2" />
                                  Mark as Shipped
                                </Button>
                                <Button 
                                  variant="outline" 
                                  className="flex-1"
                                  onClick={() => handleEmailCustomer(order)}
                                >
                                  <Mail className="h-4 w-4 mr-2" />
                                  Email Customer
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Product Catalog</CardTitle>
                <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Package className="h-4 w-4 mr-2" />
                      Add New Product
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Add New Product</DialogTitle>
                      <DialogDescription>
                        Fill in the details below to list a new product in your catalog
                      </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-6 mt-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        {/* Product Name */}
                        <div className="md:col-span-2">
                          <Label htmlFor="productName">Product Name *</Label>
                          <Input
                            id="productName"
                            placeholder="e.g., Lavender Dreams"
                            value={newProduct.name}
                            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                          />
                        </div>

                        {/* Price */}
                        <div>
                          <Label htmlFor="price">Price ($) *</Label>
                          <Input
                            id="price"
                            type="number"
                            placeholder="29.99"
                            value={newProduct.price}
                            onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                          />
                        </div>

                        {/* Stock */}
                        <div>
                          <Label htmlFor="stock">Stock Quantity *</Label>
                          <Input
                            id="stock"
                            type="number"
                            placeholder="50"
                            value={newProduct.stock}
                            onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                          />
                        </div>

                        {/* Scent */}
                        <div>
                          <Label htmlFor="scent">Scent *</Label>
                          <Input
                            id="scent"
                            placeholder="e.g., Lavender, Rose, Vanilla"
                            value={newProduct.scent}
                            onChange={(e) => setNewProduct({ ...newProduct, scent: e.target.value })}
                          />
                        </div>

                        {/* Size */}
                        <div>
                          <Label htmlFor="size">Size *</Label>
                          <Select
                            value={newProduct.size}
                            onValueChange={(value) => setNewProduct({ ...newProduct, size: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="8 oz">8 oz (40-45 hours)</SelectItem>
                              <SelectItem value="12 oz">12 oz (60-65 hours)</SelectItem>
                              <SelectItem value="16 oz">16 oz (80-90 hours)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Category */}
                        <div>
                          <Label htmlFor="category">Category *</Label>
                          <Select
                            value={newProduct.category}
                            onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Floral">Floral</SelectItem>
                              <SelectItem value="Fresh">Fresh</SelectItem>
                              <SelectItem value="Sweet">Sweet</SelectItem>
                              <SelectItem value="Woodsy">Woodsy</SelectItem>
                              <SelectItem value="Spicy">Spicy</SelectItem>
                              <SelectItem value="Fruity">Fruity</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Image Upload/URL Section */}
                        <div className="md:col-span-2 space-y-3">
                          <Label>Product Image (Optional)</Label>
                          
                          {/* Toggle between Upload and URL */}
                          <Tabs value={imageUploadMethod} onValueChange={(v) => setImageUploadMethod(v as 'url' | 'upload')} className="w-full">
                            <TabsList className="grid w-full grid-cols-2">
                              <TabsTrigger value="upload" className="flex items-center gap-2">
                                <Upload className="h-4 w-4" />
                                Upload Image
                              </TabsTrigger>
                              <TabsTrigger value="url" className="flex items-center gap-2">
                                <LinkIcon className="h-4 w-4" />
                                Image URL
                              </TabsTrigger>
                            </TabsList>

                            <TabsContent value="upload" className="space-y-2">
                              <input
                                type="file"
                                id="imageUpload"
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                              />
                              {newProduct.image && imageUploadMethod === 'upload' ? (
                                <div className="border-2 border-dashed rounded-lg p-6 text-center bg-green-50 dark:bg-green-950/20 border-green-300">
                                  <CheckCircle className="h-12 w-12 mx-auto text-green-600 mb-3" />
                                  <p className="text-sm font-medium mb-3">Image Uploaded Successfully!</p>
                                  <div className="flex gap-2 justify-center">
                                    <Button
                                      type="button"
                                      variant="outline"
                                      size="sm"
                                      onClick={() => {
                                        const input = document.getElementById('imageUpload') as HTMLInputElement;
                                        if (input) {
                                          input.value = '';
                                          input.click();
                                        }
                                      }}
                                    >
                                      <Upload className="h-4 w-4 mr-2" />
                                      Change Image
                                    </Button>
                                    <Button
                                      type="button"
                                      variant="destructive"
                                      size="sm"
                                      onClick={() => {
                                        setNewProduct({ ...newProduct, image: '' });
                                        const input = document.getElementById('imageUpload') as HTMLInputElement;
                                        if (input) input.value = '';
                                      }}
                                    >
                                      Remove
                                    </Button>
                                  </div>
                                </div>
                              ) : (
                                <label
                                  htmlFor="imageUpload"
                                  className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary hover:bg-accent/50 transition-all cursor-pointer bg-muted/30 block"
                                >
                                  <ImageIcon className="h-16 w-16 mx-auto text-muted-foreground mb-3" />
                                  <p className="text-sm font-medium mb-1">Click to upload or drag & drop</p>
                                  <p className="text-xs text-muted-foreground mb-3">JPG, PNG, GIF up to 5MB</p>
                                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium">
                                    <Upload className="h-4 w-4" />
                                    Choose File from Computer
                                  </div>
                                </label>
                              )}
                            </TabsContent>

                            <TabsContent value="url" className="space-y-2">
                              <Input
                                id="imageUrl"
                                placeholder="https://example.com/product-image.jpg"
                                value={imageUploadMethod === 'url' ? newProduct.image : ''}
                                onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                              />
                              <p className="text-xs text-muted-foreground">
                                Paste a direct link to your product image
                              </p>
                            </TabsContent>
                          </Tabs>

                          <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" />
                            💡 No image? A default candle image will be used automatically.
                          </p>
                        </div>

                        {/* Description */}
                        <div className="md:col-span-2">
                          <Label htmlFor="description">Description *</Label>
                          <Textarea
                            id="description"
                            placeholder="Describe your product's unique features and benefits..."
                            rows={4}
                            value={newProduct.description}
                            onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                          />
                        </div>
                      </div>

                      {/* Preview */}
                      {newProduct.name && (
                        <div className="p-4 border rounded-lg bg-muted/50">
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            Preview
                            {!newProduct.image && (
                              <Badge variant="outline" className="text-xs">Using Default Image</Badge>
                            )}
                          </h4>
                          <div className="flex gap-4">
                            <div className="w-20 h-20 rounded bg-gradient-to-br from-amber-100 to-orange-200 dark:from-amber-900 dark:to-orange-800 flex items-center justify-center relative overflow-hidden">
                              {newProduct.image ? (
                                <img src={newProduct.image} alt="Preview" className="w-full h-full object-cover rounded" />
                              ) : (
                                <div className="flex flex-col items-center">
                                  <Package className="h-6 w-6 text-amber-700 dark:text-amber-200" />
                                  <span className="text-[8px] text-amber-700 dark:text-amber-200 mt-1">Default</span>
                                </div>
                              )}
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">{newProduct.name}</p>
                              <p className="text-sm text-muted-foreground">{newProduct.category} - {newProduct.scent}</p>
                              <p className="text-sm text-muted-foreground">{newProduct.size}</p>
                              {newProduct.price && (
                                <p className="text-lg font-bold text-primary mt-1">${newProduct.price}</p>
                              )}
                            </div>
                          </div>
                          {!newProduct.image && (
                            <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1">
                              <AlertCircle className="h-3 w-3" />
                              A professional candle image will be automatically assigned to your product
                            </p>
                          )}
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <Button className="flex-1" onClick={handleAddProduct}>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Add Product
                        </Button>
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={() => {
                            setNewProduct({
                              name: '',
                              price: '',
                              stock: '',
                              scent: '',
                              size: '8 oz',
                              category: 'Floral',
                              description: '',
                              image: '',
                            });
                            setIsAddProductOpen(false);
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                {/* Status Filter */}
                <div className="mb-6 p-4 border rounded-lg bg-muted/50">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-sm">Filter by Status</h3>
                    <Badge variant="outline">
                      {statusFilter === 'all' ? topProducts.length : 
                       topProducts.filter(p => {
                         if (statusFilter === 'sold-out') return p.stock === 0;
                         if (statusFilter === 'unavailable') return p.status === 'unavailable' && p.stock > 0;
                         if (statusFilter === 'available') return p.status === 'active' && p.stock > 0;
                         return true;
                       }).length} products
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant={statusFilter === 'all' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setStatusFilter('all')}
                    >
                      All Products
                    </Button>
                    <Button
                      variant={statusFilter === 'available' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setStatusFilter('available')}
                      className="flex items-center gap-1"
                    >
                      <CheckCircle className="h-3 w-3" />
                      Available ({topProducts.filter(p => p.status === 'active' && p.stock > 0).length})
                    </Button>
                    <Button
                      variant={statusFilter === 'sold-out' ? 'destructive' : 'outline'}
                      size="sm"
                      onClick={() => setStatusFilter('sold-out')}
                      className="flex items-center gap-1"
                    >
                      <AlertCircle className="h-3 w-3" />
                      Sold Out ({topProducts.filter(p => p.stock === 0).length})
                    </Button>
                    <Button
                      variant={statusFilter === 'unavailable' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setStatusFilter('unavailable')}
                      className="flex items-center gap-1"
                    >
                      <Package className="h-3 w-3" />
                      Unavailable ({topProducts.filter(p => p.status === 'unavailable' && p.stock > 0).length})
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  {topProducts.filter(product => {
                    if (statusFilter === 'all') return true;
                    if (statusFilter === 'sold-out') return product.stock === 0;
                    if (statusFilter === 'unavailable') return product.status === 'unavailable' && product.stock > 0;
                    if (statusFilter === 'available') return product.status === 'active' && product.stock > 0;
                    return true;
                  }).map((product, index) => (
                    <Dialog key={product.id}>
                      <div className="flex items-center gap-4 p-4 border rounded-lg hover:bg-accent transition-colors">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium text-lg">{product.name}</p>
                            <Badge variant={
                              product.stock === 0 ? 'destructive' : 
                              product.status === 'unavailable' ? 'secondary' :
                              product.status === 'active' ? 'default' : 'secondary'
                            }>
                              {product.stock === 0 ? 'Sold Out' : 
                               product.status === 'unavailable' ? 'Unavailable' :
                               product.status === 'active' ? 'Available' : product.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{product.description}</p>
                          <div className="flex gap-4 text-sm">
                            <span className="text-muted-foreground">
                              <strong>Category:</strong> {product.category}
                            </span>
                            <span className="text-muted-foreground">
                              <strong>Scent:</strong> {product.scent}
                            </span>
                            <span className="text-muted-foreground">
                              <strong>Size:</strong> {product.size}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">${product.price}</p>
                          <p className={`text-sm font-medium ${product.stock === 0 ? 'text-red-600' : product.stock < 20 ? 'text-yellow-600' : 'text-muted-foreground'}`}>
                            {product.stock === 0 ? 'Sold Out' : `Stock: ${product.stock} units`}
                          </p>
                          <p className="text-sm text-green-600">{product.sold} sold</p>
                        </div>
                        <div className="flex flex-col gap-2">
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                          </DialogTrigger>
                          <Button 
                            variant="destructive" 
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteProduct(product.id, product.name);
                            }}
                          >
                            <Trash2 className="h-4 w-4 mr-1" />
                            Delete
                          </Button>
                        </div>
                      </div>

                      <DialogContent className="max-w-3xl">
                        <DialogHeader>
                          <DialogTitle>Product Details - {product.name}</DialogTitle>
                          <DialogDescription>
                            Complete product information and inventory management
                          </DialogDescription>
                        </DialogHeader>

                        <div className="grid md:grid-cols-2 gap-6 mt-4">
                          {/* Product Image */}
                          <div>
                            <img 
                              src={product.image} 
                              alt={product.name}
                              className="w-full h-64 rounded-lg object-cover mb-4"
                            />
                            <div className="grid grid-cols-2 gap-2">
                              <Button variant="outline" className="w-full">
                                Edit Images
                              </Button>
                              <Button variant="outline" className="w-full">
                                Upload New
                              </Button>
                            </div>
                          </div>

                          {/* Product Info */}
                          <div className="space-y-4">
                            <div>
                              <h3 className="font-semibold mb-2">Basic Information</h3>
                              <div className="space-y-2 bg-muted p-4 rounded-lg">
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Product ID:</span>
                                  <span className="font-medium">{product.id}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Price:</span>
                                  <span className="font-bold text-lg">${product.price}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Category:</span>
                                  <span>{product.category}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Status:</span>
                                  <Badge variant={
                                    product.stock === 0 ? 'destructive' :
                                    product.status === 'unavailable' ? 'secondary' :
                                    product.status === 'active' ? 'default' : 'secondary'
                                  }>
                                    {product.stock === 0 ? 'Sold Out' :
                                     product.status === 'unavailable' ? 'Unavailable' :
                                     product.status === 'active' ? 'Available' : product.status}
                                  </Badge>
                                </div>
                              </div>
                            </div>

                            <Separator />

                            <div>
                              <h3 className="font-semibold mb-2">Product Specifications</h3>
                              <div className="space-y-2 bg-muted p-4 rounded-lg">
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Scent:</span>
                                  <span>{product.scent}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Size:</span>
                                  <span>{product.size}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Burn Time:</span>
                                  <span>{product.burnTime}</span>
                                </div>
                              </div>
                            </div>

                            <Separator />

                            <div>
                              <h3 className="font-semibold mb-2">Inventory & Sales</h3>
                              <div className="space-y-3 bg-muted p-4 rounded-lg">
                                <div className="flex justify-between items-center">
                                  <span className="text-muted-foreground">Current Stock:</span>
                                  <span className={product.stock === 0 ? 'text-red-600 font-bold' : product.stock < 20 ? 'text-yellow-600 font-bold' : 'font-medium'}>
                                    {product.stock === 0 ? 'SOLD OUT' : `${product.stock} units`}
                                  </span>
                                </div>
                                
                                {/* Stock Update Controls */}
                                <div className="pt-2 border-t">
                                  <p className="text-xs font-medium text-muted-foreground mb-2">Quick Stock Update:</p>
                                  <div className="flex gap-2">
                                    <Button
                                      type="button"
                                      size="sm"
                                      variant="outline"
                                      className="flex-1"
                                      onClick={() => handleQuickStockUpdate(product.id, -10)}
                                      disabled={product.stock < 10}
                                    >
                                      -10
                                    </Button>
                                    <Button
                                      type="button"
                                      size="sm"
                                      variant="outline"
                                      className="flex-1"
                                      onClick={() => handleQuickStockUpdate(product.id, -5)}
                                      disabled={product.stock < 5}
                                    >
                                      -5
                                    </Button>
                                    <Button
                                      type="button"
                                      size="sm"
                                      variant="outline"
                                      className="flex-1"
                                      onClick={() => handleQuickStockUpdate(product.id, -1)}
                                      disabled={product.stock < 1}
                                    >
                                      -1
                                    </Button>
                                    <Button
                                      type="button"
                                      size="sm"
                                      variant="default"
                                      className="flex-1"
                                      onClick={() => handleQuickStockUpdate(product.id, 1)}
                                    >
                                      +1
                                    </Button>
                                    <Button
                                      type="button"
                                      size="sm"
                                      variant="default"
                                      className="flex-1"
                                      onClick={() => handleQuickStockUpdate(product.id, 5)}
                                    >
                                      +5
                                    </Button>
                                    <Button
                                      type="button"
                                      size="sm"
                                      variant="default"
                                      className="flex-1"
                                      onClick={() => handleQuickStockUpdate(product.id, 10)}
                                    >
                                      +10
                                    </Button>
                                  </div>
                                </div>

                                {/* Availability Status */}
                                <div className="pt-2 border-t">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs font-medium text-muted-foreground">Product Availability:</span>
                                    <Badge variant={
                                      product.stock === 0 ? 'destructive' :
                                      product.status === 'unavailable' ? 'secondary' :
                                      product.status === 'active' ? 'default' : 'secondary'
                                    }>
                                      {product.stock === 0 ? 'Sold Out' :
                                       product.status === 'unavailable' ? 'Unavailable' :
                                       product.status === 'active' ? 'Available' : product.status}
                                    </Badge>
                                  </div>
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant={product.status === 'active' && product.stock > 0 ? 'destructive' : 'default'}
                                    className="w-full"
                                    onClick={() => handleToggleAvailability(product.id)}
                                    disabled={product.stock === 0}
                                  >
                                    {product.stock === 0 ? 'Sold Out - Add Stock First' :
                                     product.status === 'active' ? 'Mark as Unavailable' : 'Mark as Available'}
                                  </Button>
                                </div>

                                <Separator />

                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Units Sold:</span>
                                  <span className="text-green-600 font-medium">{product.sold}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Total Revenue:</span>
                                  <span className="font-bold">${product.revenue.toLocaleString()}</span>
                                </div>
                              </div>
                            </div>

                            <Separator />

                            <div>
                              <h3 className="font-semibold mb-2">Description</h3>
                              <p className="text-sm text-muted-foreground bg-muted p-4 rounded-lg">
                                {product.description}
                              </p>
                            </div>

                            {/* Action Buttons */}
                            <div className="grid grid-cols-3 gap-2 pt-4">
                              <Button className="w-full">
                                Edit Product
                              </Button>
                              <Button variant="outline" className="w-full">
                                Update Stock
                              </Button>
                              <Button 
                                variant="destructive" 
                                className="w-full"
                                onClick={() => handleDeleteProduct(product.id, product.name)}
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  ))}
                  
                  {/* Empty State */}
                  {topProducts.filter(product => {
                    if (statusFilter === 'all') return true;
                    if (statusFilter === 'sold-out') return product.stock === 0;
                    if (statusFilter === 'unavailable') return product.status === 'unavailable' && product.stock > 0;
                    if (statusFilter === 'available') return product.status === 'active' && product.stock > 0;
                    return true;
                  }).length === 0 && (
                    <div className="text-center py-12">
                      <Package className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No Products Found</h3>
                      <p className="text-muted-foreground mb-4">
                        {statusFilter === 'sold-out' && "No products are currently sold out."}
                        {statusFilter === 'unavailable' && "No products are marked as unavailable."}
                        {statusFilter === 'available' && "No products are currently available."}
                      </p>
                      <Button onClick={() => setStatusFilter('all')} variant="outline">
                        View All Products
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Order Statistics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Completed Orders</span>
                      <span className="font-bold text-green-600">
                        {stats.completedOrders}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Pending Orders</span>
                      <span className="font-bold text-yellow-600">
                        {stats.pendingOrders}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Average Order Value</span>
                      <span className="font-bold">
                        ${(stats.revenue / stats.totalOrders).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Conversion Rate</span>
                      <span className="font-bold">
                        {((stats.totalOrders / stats.totalUsers) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    System Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Active Users</span>
                      <Badge variant="outline" className="bg-green-500/10 text-green-600">
                        {Math.floor(stats.totalUsers * 0.3)} Online
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Server Status</span>
                      <Badge variant="outline" className="bg-green-500/10 text-green-600">
                        Operational
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Database</span>
                      <Badge variant="outline" className="bg-green-500/10 text-green-600">
                        Healthy
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Last Backup</span>
                      <span className="text-sm text-muted-foreground">2 hours ago</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AdminDashboard;
