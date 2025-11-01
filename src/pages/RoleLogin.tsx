import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Eye, EyeOff, User, Shield, Briefcase } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const RoleLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'user' | 'admin' | 'partner'>('user');

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent, role: 'user' | 'admin' | 'partner') => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(formData.email, formData.password, role);
      
      toast({
        title: 'Login Successful!',
        description: `Welcome back! Redirecting to ${role} dashboard...`,
      });

      // Redirect based on role
      setTimeout(() => {
        if (role === 'admin') {
          navigate('/admin');
        } else if (role === 'partner') {
          navigate('/partner');
        } else {
          navigate('/account');
        }
      }, 1000);
    } catch (error) {
      toast({
        title: 'Login Failed',
        description: 'Please check your credentials and try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const quickLoginCredentials = {
    user: {
      email: 'user@example.com',
      password: 'user123',
    },
    admin: {
      email: 'admin@example.com',
      password: 'admin123',
    },
    partner: {
      email: 'partner@example.com',
      password: 'partner123',
    },
  };

  const handleQuickLogin = async (role: 'user' | 'admin' | 'partner') => {
    const creds = quickLoginCredentials[role];
    setFormData(creds);
    setSelectedRole(role);
    
    // Auto-submit after setting credentials
    setTimeout(() => {
      handleSubmit(new Event('submit') as any, role);
    }, 100);
  };

  const roleInfo = {
    user: {
      icon: <User className="h-6 w-6" />,
      title: 'User Login',
      description: 'Access your account, orders, and wishlist',
      color: 'text-blue-600',
      bgColor: 'bg-blue-500/10',
    },
    admin: {
      icon: <Shield className="h-6 w-6" />,
      title: 'Admin Login',
      description: 'Manage users, orders, and system settings',
      color: 'text-red-600',
      bgColor: 'bg-red-500/10',
    },
    partner: {
      icon: <Briefcase className="h-6 w-6" />,
      title: 'Partner Login',
      description: 'Track sales, commission, and products',
      color: 'text-green-600',
      bgColor: 'bg-green-500/10',
    },
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted p-4">
      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Role-Based Access</h1>
          <p className="text-muted-foreground">
            Login as User, Admin, or Partner to see different dashboards
          </p>
        </div>

        {/* Quick Access Buttons */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {(['user', 'admin', 'partner'] as const).map((role) => (
            <Card
              key={role}
              className="border-2 hover:border-primary transition-all cursor-pointer"
              onClick={() => setSelectedRole(role)}
            >
              <CardContent className="p-6">
                <div className={`w-12 h-12 rounded-full ${roleInfo[role].bgColor} flex items-center justify-center mb-4 ${roleInfo[role].color}`}>
                  {roleInfo[role].icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{roleInfo[role].title}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {roleInfo[role].description}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleQuickLogin(role);
                  }}
                >
                  Quick Login as {role.charAt(0).toUpperCase() + role.slice(1)}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Login Form */}
        <Card className="border-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Login Form</CardTitle>
              <Badge variant="outline" className={`${roleInfo[selectedRole].bgColor} ${roleInfo[selectedRole].color}`}>
                {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} Mode
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedRole} onValueChange={(v) => setSelectedRole(v as any)}>
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="user">
                  <User className="h-4 w-4 mr-2" />
                  User
                </TabsTrigger>
                <TabsTrigger value="admin">
                  <Shield className="h-4 w-4 mr-2" />
                  Admin
                </TabsTrigger>
                <TabsTrigger value="partner">
                  <Briefcase className="h-4 w-4 mr-2" />
                  Partner
                </TabsTrigger>
              </TabsList>

              {(['user', 'admin', 'partner'] as const).map((role) => (
                <TabsContent key={role} value={role}>
                  <form onSubmit={(e) => handleSubmit(e, role)} className="space-y-4">
                    <div>
                      <Label>Email Address</Label>
                      <Input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={`${role}@example.com`}
                      />
                    </div>

                    <div>
                      <Label>Password</Label>
                      <div className="relative">
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={formData.password}
                          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                          placeholder="Enter your password"
                          className="pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Demo Credentials */}
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-sm font-medium mb-2">Demo Credentials:</p>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p>Email: {quickLoginCredentials[role].email}</p>
                        <p>Password: {quickLoginCredentials[role].password}</p>
                      </div>
                    </div>

                    <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                      {isLoading ? 'Logging in...' : `Login as ${role.charAt(0).toUpperCase() + role.slice(1)}`}
                    </Button>

                    <div className="text-center">
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => navigate('/')}
                      >
                        Back to Home
                      </Button>
                    </div>
                  </form>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>

        {/* Info Section */}
        <Card className="mt-8 border-primary/20 bg-primary/5">
          <CardContent className="p-6">
            <h3 className="font-bold text-lg mb-3">Access Level Information:</h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <User className="h-4 w-4 text-blue-600" />
                  <span className="font-medium">User Access</span>
                </div>
                <ul className="text-muted-foreground space-y-1 ml-6 list-disc">
                  <li>View and manage orders</li>
                  <li>Update profile information</li>
                  <li>Manage wishlist</li>
                  <li>Track order history</li>
                </ul>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="h-4 w-4 text-red-600" />
                  <span className="font-medium">Admin Access</span>
                </div>
                <ul className="text-muted-foreground space-y-1 ml-6 list-disc">
                  <li>Manage all users</li>
                  <li>View all orders and analytics</li>
                  <li>Product inventory management</li>
                  <li>System configuration</li>
                </ul>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Briefcase className="h-4 w-4 text-green-600" />
                  <span className="font-medium">Partner Access</span>
                </div>
                <ul className="text-muted-foreground space-y-1 ml-6 list-disc">
                  <li>Track sales and commission</li>
                  <li>Manage products</li>
                  <li>View customer analytics</li>
                  <li>Payment tracking</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RoleLogin;
