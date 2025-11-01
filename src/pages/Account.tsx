import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Package, MapPin, Heart, Settings, LogOut, ShoppingBag } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

// Generate random user data
const generateUserData = () => {
  const firstNames = ['Sarah', 'Michael', 'Emily', 'James', 'Jessica', 'David'];
  const lastNames = ['Johnson', 'Chen', 'Davis', 'Wilson', 'Martinez', 'Brown'];
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  
  return {
    firstName,
    lastName,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`,
    phone: `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
    joinDate: `Member since ${2020 + Math.floor(Math.random() * 5)}`,
  };
};

// Generate random orders
const generateOrders = () => {
  const statuses = ['Delivered', 'In Transit', 'Processing', 'Delivered', 'Delivered'];
  const orderCount = Math.floor(Math.random() * 5) + 2; // 2-6 orders
  
  return Array.from({ length: orderCount }, (_, i) => ({
    id: `ORD-${1000 + i}`,
    date: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    items: Math.floor(Math.random() * 4) + 1,
    total: (Math.floor(Math.random() * 150) + 50).toFixed(2),
  }));
};

// Generate random addresses
const generateAddresses = () => {
  const streets = ['Oak Street', 'Maple Avenue', 'Pine Road', 'Cedar Lane', 'Elm Drive'];
  const cities = ['New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'Houston, TX', 'Phoenix, AZ'];
  
  return [
    {
      id: '1',
      type: 'Home',
      name: 'Home Address',
      address: `${Math.floor(Math.random() * 999) + 100} ${streets[Math.floor(Math.random() * streets.length)]}`,
      city: cities[Math.floor(Math.random() * cities.length)],
      zip: `${Math.floor(Math.random() * 90000) + 10000}`,
      isDefault: true,
    },
    {
      id: '2',
      type: 'Work',
      name: 'Work Address',
      address: `${Math.floor(Math.random() * 999) + 100} ${streets[Math.floor(Math.random() * streets.length)]}`,
      city: cities[Math.floor(Math.random() * cities.length)],
      zip: `${Math.floor(Math.random() * 90000) + 10000}`,
      isDefault: false,
    },
  ];
};

const Account = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(generateUserData());
  const [orders, setOrders] = useState(generateOrders());
  const [addresses, setAddresses] = useState(generateAddresses());
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    setUserData(generateUserData());
    setOrders(generateOrders());
    setAddresses(generateAddresses());
  }, []);

  const handleSaveProfile = () => {
    setEditMode(false);
    toast({
      title: 'Profile Updated',
      description: 'Your profile has been successfully updated.',
    });
  };

  const handleLogout = () => {
    toast({
      title: 'Logged Out',
      description: 'You have been successfully logged out.',
    });
    setTimeout(() => navigate('/'), 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Account</h1>
          <p className="text-muted-foreground">{userData.joinDate}</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-border">
              <CardContent className="p-6">
                {/* Profile Summary */}
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg">{userData.firstName} {userData.lastName}</h3>
                  <p className="text-sm text-muted-foreground">{userData.email}</p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-border">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">{orders.length}</p>
                    <p className="text-xs text-muted-foreground">Orders</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">{Math.floor(Math.random() * 10) + 5}</p>
                    <p className="text-xs text-muted-foreground">Wishlist</p>
                  </div>
                </div>

                {/* Logout Button */}
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="profile" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8">
                <TabsTrigger value="profile">
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </TabsTrigger>
                <TabsTrigger value="orders">
                  <Package className="h-4 w-4 mr-2" />
                  Orders
                </TabsTrigger>
                <TabsTrigger value="addresses">
                  <MapPin className="h-4 w-4 mr-2" />
                  Addresses
                </TabsTrigger>
                <TabsTrigger value="wishlist">
                  <Heart className="h-4 w-4 mr-2" />
                  Wishlist
                </TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile">
                <Card className="border-border">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-2xl font-bold">Profile Information</h2>
                      <Button
                        variant={editMode ? 'default' : 'outline'}
                        onClick={() => editMode ? handleSaveProfile() : setEditMode(true)}
                      >
                        <Settings className="mr-2 h-4 w-4" />
                        {editMode ? 'Save Changes' : 'Edit Profile'}
                      </Button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">First Name</label>
                        <Input
                          value={userData.firstName}
                          onChange={(e) => setUserData({ ...userData, firstName: e.target.value })}
                          disabled={!editMode}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Last Name</label>
                        <Input
                          value={userData.lastName}
                          onChange={(e) => setUserData({ ...userData, lastName: e.target.value })}
                          disabled={!editMode}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email</label>
                        <Input
                          type="email"
                          value={userData.email}
                          onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                          disabled={!editMode}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Phone</label>
                        <Input
                          value={userData.phone}
                          onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                          disabled={!editMode}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Orders Tab */}
              <TabsContent value="orders">
                <Card className="border-border">
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-6">Order History</h2>
                    
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <Card key={order.id} className="border-border">
                          <CardContent className="p-4">
                            <div className="flex flex-col sm:flex-row justify-between gap-4">
                              <div className="flex gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                  <ShoppingBag className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                  <p className="font-bold">{order.id}</p>
                                  <p className="text-sm text-muted-foreground">{order.date}</p>
                                  <p className="text-sm text-muted-foreground">{order.items} items</p>
                                </div>
                              </div>
                              
                              <div className="flex flex-col sm:items-end justify-between">
                                <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                                  order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                  order.status === 'In Transit' ? 'bg-blue-100 text-blue-700' :
                                  'bg-yellow-100 text-yellow-700'
                                }`}>
                                  {order.status}
                                </span>
                                <p className="text-lg font-bold mt-2">${order.total}</p>
                                <Button variant="outline" size="sm" className="mt-2">
                                  View Details
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Addresses Tab */}
              <TabsContent value="addresses">
                <Card className="border-border">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-2xl font-bold">Saved Addresses</h2>
                      <Button>Add New Address</Button>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      {addresses.map((address) => (
                        <Card key={address.id} className="border-border">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-2">
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-primary" />
                                <span className="font-bold">{address.type}</span>
                              </div>
                              {address.isDefault && (
                                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                                  Default
                                </span>
                              )}
                            </div>
                            <p className="text-sm mb-1">{address.address}</p>
                            <p className="text-sm mb-3">{address.city} {address.zip}</p>
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm">Edit</Button>
                              <Button variant="ghost" size="sm">Remove</Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Wishlist Tab */}
              <TabsContent value="wishlist">
                <Card className="border-border">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-2xl font-bold">My Wishlist</h2>
                      <Button onClick={() => navigate('/wishlist')}>
                        View Full Wishlist
                      </Button>
                    </div>
                    
                    <div className="text-center py-12">
                      <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">
                        You have {Math.floor(Math.random() * 10) + 5} items in your wishlist
                      </p>
                      <Button onClick={() => navigate('/wishlist')}>
                        Go to Wishlist
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Account;
