import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SimpleBarChart, SimpleLineChart, SimplePieChart } from '@/components/charts/SimpleChart';
import StatusBadge from '@/components/common/StatusBadge';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Users, 
  Package, 
  TrendingUp, 
  AlertTriangle,
  Truck,
  DollarSign,
  Clock,
  CheckCircle,
  BarChart3,
  Settings,
  UserPlus,
  ShoppingCart,
  Star,
  MapPin
} from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();

  // Mock analytics data
  const revenueData = [
    { name: 'Jan', value: 45000 },
    { name: 'Feb', value: 52000 },
    { name: 'Mar', value: 48000 },
    { name: 'Apr', value: 61000 },
    { name: 'May', value: 55000 },
    { name: 'Jun', value: 67000 }
  ];

  const orderStatusData = [
    { name: 'Delivered', value: 156 },
    { name: 'Pending', value: 23 },
    { name: 'In Transit', value: 18 },
    { name: 'Cancelled', value: 8 }
  ];

  const topProducts = [
    { name: '14.2kg LPG', value: 45 },
    { name: '19kg Commercial', value: 32 },
    { name: '5kg LPG', value: 28 },
    { name: '35kg Industrial', value: 15 }
  ];

  const recentOrders = [
    {
      id: 'ORD-001',
      customer: 'John Doe',
      product: '14.2kg LPG',
      status: 'pending' as const,
      amount: 850,
      date: '2024-01-22'
    },
    {
      id: 'ORD-002',
      customer: 'Jane Smith',
      product: '19kg Commercial',
      status: 'confirmed' as const,
      amount: 1200,
      date: '2024-01-22'
    },
    {
      id: 'ORD-003',
      customer: 'Mike Johnson',
      product: '14.2kg LPG',
      status: 'out-for-delivery' as const,
      amount: 850,
      date: '2024-01-21'
    }
  ];

  const deliveryPersonnel = [
    {
      id: '1',
      name: 'Rajesh Kumar',
      status: 'available',
      activeOrders: 0,
      rating: 4.8,
      totalDeliveries: 145
    },
    {
      id: '2',
      name: 'Priya Sharma',
      status: 'busy',
      activeOrders: 3,
      rating: 4.9,
      totalDeliveries: 189
    },
    {
      id: '3',
      name: 'Amit Patel',
      status: 'available',
      activeOrders: 0,
      rating: 4.7,
      totalDeliveries: 203
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Admin Dashboard 📊
        </h1>
        <p className="text-muted-foreground">
          Monitor and manage your RefuelNow operations from a single place.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="dashboard-card group cursor-pointer hover:scale-105 transition-transform">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Manage Orders</CardTitle>
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <ShoppingCart className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <Button className="w-full btn-hero" asChild>
              <Link to="/admin/orders">
                <ShoppingCart className="mr-2 h-4 w-4" />
                View Orders
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="dashboard-card group cursor-pointer hover:scale-105 transition-transform">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inventory</CardTitle>
            <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
              <Package className="h-4 w-4 text-secondary" />
            </div>
          </CardHeader>
          <CardContent>
            <Button className="w-full btn-secondary" asChild>
              <Link to="/admin/inventory">
                <Package className="mr-2 h-4 w-4" />
                Stock Control
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="dashboard-card group cursor-pointer hover:scale-105 transition-transform">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Delivery Team</CardTitle>
            <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition-colors">
              <Truck className="h-4 w-4 text-accent" />
            </div>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" asChild>
              <Link to="/admin/delivery">
                <Truck className="mr-2 h-4 w-4" />
                Manage Team
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="dashboard-card group cursor-pointer hover:scale-105 transition-transform">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Analytics</CardTitle>
            <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center group-hover:bg-success/20 transition-colors">
              <BarChart3 className="h-4 w-4 text-success" />
            </div>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full" asChild>
              <Link to="/admin/analytics">
                <BarChart3 className="mr-2 h-4 w-4" />
                View Reports
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹3,28,000</div>
            <p className="text-xs text-muted-foreground">
              +12.5% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">205</div>
            <p className="text-xs text-muted-foreground">
              +8.2% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">
              +15.3% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Delivery Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98.5%</div>
            <p className="text-xs text-muted-foreground">
              +0.8% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Revenue Chart */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
            <CardDescription>Revenue trends over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <SimpleLineChart data={revenueData} />
          </CardContent>
        </Card>

        {/* Order Status Distribution */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle>Order Status Distribution</CardTitle>
            <CardDescription>Current status of all orders</CardDescription>
          </CardHeader>
          <CardContent>
            <SimplePieChart data={orderStatusData} />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <Card className="dashboard-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Orders</CardTitle>
              <Button variant="outline" size="sm" asChild>
                <Link to="/admin/orders">View All</Link>
              </Button>
            </div>
            <CardDescription>Latest customer orders requiring attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <ShoppingCart className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{order.customer}</p>
                      <p className="text-sm text-muted-foreground">
                        {order.id} • {order.product}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <StatusBadge status={order.status} />
                    <p className="text-sm font-medium mt-1">₹{order.amount}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Delivery Personnel Status */}
        <Card className="dashboard-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Delivery Team</CardTitle>
              <Button variant="outline" size="sm" asChild>
                <Link to="/admin/delivery">Manage</Link>
              </Button>
            </div>
            <CardDescription>Current status of delivery personnel</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {deliveryPersonnel.map((person) => (
                <div key={person.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                      <Truck className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium">{person.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {person.totalDeliveries} deliveries • ⭐ {person.rating}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={person.status === 'available' ? 'status-delivered' : 'status-pending'}>
                      {person.status === 'available' ? 'Available' : 'Busy'}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-1">
                      {person.activeOrders} active orders
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;