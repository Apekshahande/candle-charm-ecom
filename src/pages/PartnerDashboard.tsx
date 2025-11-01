import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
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
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Package,
  DollarSign,
  TrendingUp,
  ShoppingBag,
  Star,
  Users,
  BarChart3,
  Briefcase,
  AlertCircle,
  CheckCircle,
  Upload,
  Image as ImageIcon,
  Link as LinkIcon,
} from 'lucide-react';

interface PartnerStats {
  totalSales: number;
  commission: number;
  pendingPayments: number;
  totalProducts: number;
  averageRating: number;
  totalCustomers: number;
  growthRate: number;
}

interface Sale {
  id: string;
  productName: string;
  customerName: string;
  amount: number;
  commission: number;
  date: string;
  status: 'completed' | 'pending' | 'processing';
}

interface PartnerProduct {
  id: string;
  name: string;
  price: number;
  sold: number;
  revenue: number;
  stock: number;
  rating: number;
  scent: string;
  size: string;
  burnTime: string;
  category: string;
  status: 'active' | 'inactive' | 'out-of-stock' | 'unavailable';
  image: string;
  description: string;
}

const PartnerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<PartnerStats | null>(null);
  const [recentSales, setRecentSales] = useState<Sale[]>([]);
  const [products, setProducts] = useState<PartnerProduct[]>([]);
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
    if (!user || user.role !== 'partner') {
      navigate('/login');
      return;
    }

    // Generate random partner dashboard data
    const generateStats = (): PartnerStats => ({
      totalSales: Math.floor(Math.random() * 50000) + 10000,
      commission: Math.floor(Math.random() * 10000) + 2000,
      pendingPayments: Math.floor(Math.random() * 3000) + 500,
      totalProducts: Math.floor(Math.random() * 50) + 10,
      averageRating: (Math.random() * 1 + 4).toFixed(1) as any,
      totalCustomers: Math.floor(Math.random() * 500) + 100,
      growthRate: Math.floor(Math.random() * 40) + 10,
    });

    const generateSales = (): Sale[] => {
      const products = [
        'Lavender Dreams',
        'Rose Bliss',
        'Ocean Breeze',
        'Vanilla Comfort',
        'Citrus Burst',
        'Pine Forest',
      ];
      const customers = [
        'Alice Cooper',
        'Bob Smith',
        'Carol White',
        'David Lee',
        'Emma Johnson',
        'Frank Miller',
      ];
      const statuses: Array<'completed' | 'pending' | 'processing'> = [
        'completed',
        'pending',
        'processing',
      ];

      return Array.from({ length: 8 }, (_, i) => {
        const amount = Math.floor(Math.random() * 150) + 30;
        return {
          id: `SALE-${Math.floor(Math.random() * 90000) + 10000}`,
          productName: products[Math.floor(Math.random() * products.length)],
          customerName: customers[Math.floor(Math.random() * customers.length)],
          amount,
          commission: amount * 0.15,
          date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
          status: statuses[Math.floor(Math.random() * statuses.length)],
        };
      });
    };

    const generateProducts = (): PartnerProduct[] => {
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
        const sold = Math.floor(Math.random() * 200) + 20;
        const price = 25 + (sizeIndex * 10) + Math.floor(Math.random() * 10);
        
        return {
          id: `prod-${i + 1}`,
          name: product.name,
          price,
          sold,
          revenue: sold * price,
          stock,
          rating: parseFloat((Math.random() * 1 + 4).toFixed(1)),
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
    setRecentSales(generateSales());
    setProducts(generateProducts());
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
      default:
        return 'bg-gray-500/10 text-gray-600 border-gray-200';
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
    const productToAdd: PartnerProduct = {
      id: `prod-${Date.now()}`,
      name: newProduct.name,
      price: parseFloat(newProduct.price),
      stock: parseInt(newProduct.stock),
      sold: 0,
      revenue: 0,
      rating: 0,
      scent: newProduct.scent,
      size: newProduct.size,
      burnTime: burnTimes[newProduct.size as keyof typeof burnTimes],
      category: newProduct.category,
      status: 'active',
      image: newProduct.image || 'https://images.unsplash.com/photo-1602874801006-63157f053a2a?w=400',
      description: newProduct.description,
    };

    // Add to products list
    setProducts([productToAdd, ...products]);

    // Show success message
    toast({
      title: 'Product Listed Successfully! ✅',
      description: (
        <div className="space-y-1">
          <p><strong>Name:</strong> {productToAdd.name}</p>
          <p><strong>Price:</strong> ${productToAdd.price}</p>
          <p><strong>Stock:</strong> {productToAdd.stock} units</p>
          <p className="text-xs text-muted-foreground mt-2">Your product is now live and available for sale!</p>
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
    setProducts((prevProducts) =>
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
            title: 'Stock Updated! 📦',
            description: (
              <div className="space-y-1">
                <p><strong>Product:</strong> {product.name}</p>
                <p><strong>Previous Stock:</strong> {product.stock} units</p>
                <p><strong>New Stock:</strong> {updatedStock} units</p>
                {updatedStock === 0 && (
                  <p className="text-red-600 text-sm">⚠️ Product is now out of stock</p>
                )}
                {updatedStock < 20 && updatedStock > 0 && (
                  <p className="text-yellow-600 text-sm">⚠️ Low stock warning</p>
                )}
              </div>
            ),
          });

          return { ...product, stock: updatedStock, status: newStatus };
        }
        return product;
      })
    );
  };

  const handleQuickStockUpdate = (productId: string, amount: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const newStock = Math.max(0, product.stock + amount);
    
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        if (p.id === productId) {
          const newStatus = newStock === 0 ? 'out-of-stock' : 'active';
          
          toast({
            title: amount > 0 ? 'Stock Added! ✅' : 'Stock Reduced! ⚠️',
            description: `${p.name}: ${product.stock} → ${newStock} units (${amount > 0 ? '+' : ''}${amount})`,
          });
          
          return { ...p, stock: newStock, status: newStatus };
        }
        return p;
      })
    );
  };

  const handleToggleAvailability = (productId: string) => {
    setProducts((prevProducts) =>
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

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Partner Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user?.firstName}!</p>
            <p className="text-sm text-muted-foreground mt-1">
              Partner ID: {user?.partnerId}
            </p>
          </div>
          <Badge variant="outline" className="flex items-center gap-2 px-4 py-2">
            <Briefcase className="h-4 w-4" />
            Partner Access
          </Badge>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Sales
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.totalSales.toLocaleString()}</div>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +{stats.growthRate}% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Commission Earned
              </CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                ${stats.commission.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground mt-1">15% commission rate</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending Payments
              </CardTitle>
              <AlertCircle className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">
                ${stats.pendingPayments.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Next payout: 7 days</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Products
              </CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalProducts}</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                {stats.averageRating} avg rating
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="sales" className="space-y-6">
          <TabsList>
            <TabsTrigger value="sales">Recent Sales</TabsTrigger>
            <TabsTrigger value="products">My Products</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="sales" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Sales</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentSales.map((sale) => (
                    <div
                      key={sale.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            sale.status === 'completed'
                              ? 'bg-green-100'
                              : sale.status === 'processing'
                              ? 'bg-blue-100'
                              : 'bg-yellow-100'
                          }`}
                        >
                          {sale.status === 'completed' ? (
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          ) : sale.status === 'processing' ? (
                            <Package className="h-5 w-5 text-blue-600" />
                          ) : (
                            <AlertCircle className="h-5 w-5 text-yellow-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{sale.productName}</p>
                          <p className="text-sm text-muted-foreground">{sale.customerName}</p>
                        </div>
                      </div>
                      <div className="text-right flex items-center gap-4">
                        <div>
                          <p className="font-medium">${sale.amount.toFixed(2)}</p>
                          <p className="text-sm text-green-600">
                            Commission: ${sale.commission.toFixed(2)}
                          </p>
                        </div>
                        <div className="text-right min-w-[100px]">
                          <Badge className={getStatusColor(sale.status)}>{sale.status}</Badge>
                          <p className="text-xs text-muted-foreground mt-1">{sale.date}</p>
                        </div>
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
                <CardTitle>My Products</CardTitle>
                <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Package className="h-4 w-4 mr-2" />
                      Add New Product
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>List New Product</DialogTitle>
                      <DialogDescription>
                        Add your product details to start selling on our platform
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
                            step="0.01"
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
                                id="partnerImageUpload"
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
                                        const input = document.getElementById('partnerImageUpload') as HTMLInputElement;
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
                                        const input = document.getElementById('partnerImageUpload') as HTMLInputElement;
                                        if (input) input.value = '';
                                      }}
                                    >
                                      Remove
                                    </Button>
                                  </div>
                                </div>
                              ) : (
                                <label
                                  htmlFor="partnerImageUpload"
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
                                id="partnerImageUrl"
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
                          List Product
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
                      {statusFilter === 'all' ? products.length : 
                       products.filter(p => {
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
                      Available ({products.filter(p => p.status === 'active' && p.stock > 0).length})
                    </Button>
                    <Button
                      variant={statusFilter === 'sold-out' ? 'destructive' : 'outline'}
                      size="sm"
                      onClick={() => setStatusFilter('sold-out')}
                      className="flex items-center gap-1"
                    >
                      <AlertCircle className="h-3 w-3" />
                      Sold Out ({products.filter(p => p.stock === 0).length})
                    </Button>
                    <Button
                      variant={statusFilter === 'unavailable' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setStatusFilter('unavailable')}
                      className="flex items-center gap-1"
                    >
                      <Package className="h-3 w-3" />
                      Unavailable ({products.filter(p => p.status === 'unavailable' && p.stock > 0).length})
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  {products.filter(product => {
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
                            <span className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                              {product.rating}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">${product.price}</p>
                          <p className={`text-sm font-medium ${product.stock === 0 ? 'text-red-600' : product.stock < 20 ? 'text-yellow-600' : 'text-muted-foreground'}`}>
                            {product.stock === 0 ? 'Sold Out' : `Stock: ${product.stock}`}
                          </p>
                          <p className="text-sm text-green-600">{product.sold} sold</p>
                        </div>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </DialogTrigger>
                      </div>

                      <DialogContent className="max-w-3xl">
                        <DialogHeader>
                          <DialogTitle>Product Details - {product.name}</DialogTitle>
                          <DialogDescription>
                            Complete product information and sales analytics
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
                            <div className="space-y-2">
                              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                                <span className="text-sm font-medium">Total Sales</span>
                                <span className="text-lg font-bold text-green-600">{product.sold} units</span>
                              </div>
                              <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                                <span className="text-sm font-medium">Total Revenue</span>
                                <span className="text-lg font-bold text-blue-600">${product.revenue.toLocaleString()}</span>
                              </div>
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
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Rating:</span>
                                  <span className="flex items-center gap-1">
                                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                                    {product.rating} / 5.0
                                  </span>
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
                              <h3 className="font-semibold mb-2">Inventory Status</h3>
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

                                {product.stock < 20 && product.stock > 0 && (
                                  <div className="flex items-center gap-2 text-sm text-red-600 pt-2">
                                    <AlertCircle className="h-4 w-4" />
                                    <span>Low stock - Reorder recommended</span>
                                  </div>
                                )}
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
                            <div className="grid grid-cols-2 gap-2 pt-4">
                              <Button className="w-full">
                                Edit Product
                              </Button>
                              <Button variant="outline" className="w-full">
                                Update Stock
                              </Button>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  ))}
                  
                  {/* Empty State */}
                  {products.filter(product => {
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
                    Sales Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Total Customers</span>
                      <span className="font-bold">{stats.totalCustomers}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Repeat Purchase Rate</span>
                      <span className="font-bold text-green-600">
                        {Math.floor(Math.random() * 30 + 20)}%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Average Order Value</span>
                      <span className="font-bold">
                        ${(stats.totalSales / stats.totalCustomers).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Conversion Rate</span>
                      <span className="font-bold">
                        {Math.floor(Math.random() * 10 + 5)}%
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Customer Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">New Customers (30d)</span>
                      <Badge variant="outline" className="bg-blue-500/10 text-blue-600">
                        +{Math.floor(stats.totalCustomers * 0.2)}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Top Category</span>
                      <span className="text-sm font-medium">Floral Scents</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Average Rating</span>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(stats.averageRating)
                                ? 'fill-yellow-500 text-yellow-500'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="ml-1 text-sm font-medium">
                          {stats.averageRating}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Customer Satisfaction</span>
                      <span className="text-sm font-medium text-green-600">
                        {Math.floor(Math.random() * 10 + 90)}%
                      </span>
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

export default PartnerDashboard;
