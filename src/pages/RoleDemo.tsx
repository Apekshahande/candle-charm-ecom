import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { User, Shield, Briefcase, ArrowRight, Check } from 'lucide-react';

const RoleDemo = () => {
  const navigate = useNavigate();

  const roles = [
    {
      id: 'user',
      name: 'User',
      icon: <User className="h-12 w-12" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-200',
      description: 'Regular customer access for shopping and account management',
      features: [
        'Browse and purchase products',
        'Rate and review products',
        'Track order history',
        'Manage wishlist',
        'Update shipping addresses',
        'View order status',
      ],
      credentials: {
        email: 'user@example.com',
        password: 'user123',
      },
      dashboard: '/user',
    },
    {
      id: 'admin',
      name: 'Admin',
      icon: <Shield className="h-12 w-12" />,
      color: 'text-red-600',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-200',
      description: 'Full system access for managing the platform',
      features: [
        'Manage all users',
        'View all orders and analytics',
        'Product inventory management',
        'System configuration',
        'Monitor low stock alerts',
        'View revenue and growth metrics',
      ],
      credentials: {
        email: 'admin@example.com',
        password: 'admin123',
      },
      dashboard: '/admin',
    },
    {
      id: 'partner',
      name: 'Partner',
      icon: <Briefcase className="h-12 w-12" />,
      color: 'text-green-600',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-200',
      description: 'Business partner access for managing products and sales',
      features: [
        'Track sales and commission',
        'Manage own products',
        'View customer analytics',
        'Monitor pending payments',
        'Access performance metrics',
        'Product revenue tracking',
      ],
      credentials: {
        email: 'partner@example.com',
        password: 'partner123',
      },
      dashboard: '/partner',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Role-Based Access Control Demo
          </Badge>
          <h1 className="text-5xl font-bold mb-4">
            Choose Your Role
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience our platform from different perspectives. Each role has unique features and data visibility.
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {roles.map((role) => (
            <Card
              key={role.id}
              className={`border-2 ${role.borderColor} hover:shadow-lg transition-all duration-300 hover:scale-105`}
            >
              <CardHeader className="text-center pb-4">
                <div className={`w-20 h-20 rounded-full ${role.bgColor} flex items-center justify-center mx-auto mb-4 ${role.color}`}>
                  {role.icon}
                </div>
                <CardTitle className="text-2xl mb-2">{role.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{role.description}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Features */}
                  <div>
                    <p className="font-medium mb-2">Features:</p>
                    <ul className="space-y-2">
                      {role.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <Check className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Demo Credentials */}
                  <div className={`p-4 ${role.bgColor} rounded-lg`}>
                    <p className="font-medium text-sm mb-2">Demo Credentials:</p>
                    <div className="space-y-1 text-sm">
                      <p className="font-mono">📧 {role.credentials.email}</p>
                      <p className="font-mono">🔒 {role.credentials.password}</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <Button
                      className="w-full"
                      onClick={() => navigate('/role-login')}
                    >
                      Login as {role.name}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => navigate(role.dashboard)}
                    >
                      View Dashboard
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-lg">🎯 What is Role-Based Access?</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>
                Role-Based Access Control (RBAC) is a security approach that restricts system access
                based on a user's role within an organization.
              </p>
              <p>
                Each role has specific permissions and can only view data relevant to their
                responsibilities, ensuring data security and proper access management.
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-lg">💡 How to Test</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <ol className="list-decimal list-inside space-y-1">
                <li>Click "Login as [Role]" button on any card</li>
                <li>Use the provided demo credentials</li>
                <li>Explore the role-specific dashboard</li>
                <li>Notice different data and features for each role</li>
                <li>Switch roles to compare access levels</li>
              </ol>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="text-center mt-12">
          <div className="flex gap-4 justify-center">
            <Button size="lg" onClick={() => navigate('/role-login')}>
              Go to Role Login Page
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/')}>
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleDemo;
