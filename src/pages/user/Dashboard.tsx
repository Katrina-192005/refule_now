import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { SimpleBarChart, SimpleLineChart, FinancialLineChart } from '@/components/charts/SimpleChart';
import StatusBadge from '@/components/common/StatusBadge';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Fuel, 
  Plus, 
  Clock, 
  CheckCircle, 
  Truck, 
  CreditCard,
  Bell,
  Calendar,
  BarChart3,
  Zap,
  Shield,
  Star
} from 'lucide-react';

const CustomerDashboard = () => {
  const { user } = useAuth();

  // Mock data
  const recentOrders = [
    {
      id: '1',
      cylinderType: '14.2kg LPG',
      status: 'delivered' as const,
      orderDate: '2024-01-15',
      deliveryDate: '2024-01-15',
      amount: 850
    },
    {
      id: '2',
      cylinderType: '19kg Commercial',
      status: 'out-for-delivery' as const,
      orderDate: '2024-01-20',
      estimatedDelivery: '2024-01-20',
      amount: 1200
    },
    {
      id: '3',
      cylinderType: '14.2kg LPG',
      status: 'confirmed' as const,
      orderDate: '2024-01-22',
      estimatedDelivery: '2024-01-23',
      amount: 850
    }
  ];

  const monthlyUsage = [
    { name: 'Jan', value: 2 },
    { name: 'Feb', value: 1 },
    { name: 'Mar', value: 3 },
    { name: 'Apr', value: 2 },
    { name: 'May', value: 2 },
    { name: 'Jun', value: 1 }
  ];

  const financialData = [
    { name: 'Jan', revenue: 1800, cost: 1550, profit: 250 },
    { name: 'Feb', revenue: 1650, cost: 1400, profit: 250 },
    { name: 'Mar', revenue: 2100, cost: 1820, profit: 280 },
    { name: 'Apr', revenue: 1750, cost: 1500, profit: 250 },
    { name: 'May', revenue: 1850, cost: 1620, profit: 230 },
    { name: 'Jun', revenue: 1950, cost: 1700, profit: 250 },
  ];

  const subscriptions = [
    {
      id: '1',
      type: '14.2kg LPG',
      frequency: 'Monthly',
      nextDelivery: '2024-02-15',
      isActive: true
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {user?.firstName}! 👋
        </h1>
        <p className="text-muted-foreground">
          Manage your gas deliveries and track your orders from your dashboard.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="dashboard-card group cursor-pointer hover:scale-105 transition-transform">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quick Book</CardTitle>
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Plus className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">Book Now</p>
            <p className="text-xs text-muted-foreground">
              Order gas cylinders instantly
            </p>
            <Button className="w-full mt-3 btn-hero" asChild>
              <Link to="/book">
                <Fuel className="mr-2 h-4 w-4" />
                Book Gas
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="dashboard-card group cursor-pointer hover:scale-105 transition-transform">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Emergency</CardTitle>
            <div className="w-8 h-8 bg-destructive/10 rounded-full flex items-center justify-center group-hover:bg-destructive/20 transition-colors">
              <Zap className="h-4 w-4 text-destructive" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-destructive">SOS</p>
            <p className="text-xs text-muted-foreground">
              Emergency gas delivery
            </p>
            <Button variant="destructive" className="w-full mt-3" asChild>
              <Link to="/emergency">
                <Zap className="mr-2 h-4 w-4" />
                Emergency Book
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="dashboard-card group cursor-pointer hover:scale-105 transition-transform">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Subscription</CardTitle>
            <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center group-hover:bg-success/20 transition-colors">
              <Calendar className="h-4 w-4 text-success" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-success">Auto</p>
            <p className="text-xs text-muted-foreground">
              Set up recurring delivery
            </p>
            <Button variant="outline" className="w-full mt-3" asChild>
              <Link to="/subscriptions">
                <Calendar className="mr-2 h-4 w-4" />
                Manage
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">
              +2 from last month
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">
              Orders in progress
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹2,550</div>
            <p className="text-xs text-muted-foreground">
              Gas expenses
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.8</div>
            <p className="text-xs text-muted-foreground">
              Average delivery rating
            </p>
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
                <Link to="/history">View All</Link>
              </Button>
            </div>
            <CardDescription>Your latest gas cylinder orders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Fuel className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{order.cylinderType}</p>
                      <p className="text-sm text-muted-foreground">
                        Order #{order.id} • {order.orderDate}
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

        {/* Monthly Usage Chart */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle>Monthly Usage</CardTitle>
            <CardDescription>Your gas consumption over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <SimpleBarChart data={monthlyUsage} />
          </CardContent>
        </Card>
      </div>

      {/* Spending Overview */}
      <Card className="dashboard-card mt-8">
        <CardHeader>
          <CardTitle>Spending Overview</CardTitle>
          <CardDescription>Your monthly spend, costs and savings</CardDescription>
        </CardHeader>
        <CardContent>
          <FinancialLineChart data={financialData} />
        </CardContent>
      </Card>

      {/* Active Subscriptions */}
      {subscriptions.length > 0 && (
        <Card className="dashboard-card mt-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Active Subscriptions</CardTitle>
              <Button variant="outline" size="sm" asChild>
                <Link to="/subscriptions">Manage</Link>
              </Button>
            </div>
            <CardDescription>Your recurring gas delivery plans</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {subscriptions.map((sub) => (
                <div key={sub.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                      <Calendar className="h-5 w-5 text-success" />
                    </div>
                    <div>
                      <p className="font-medium">{sub.type}</p>
                      <p className="text-sm text-muted-foreground">
                        {sub.frequency} delivery
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={sub.isActive ? 'status-delivered' : 'status-cancelled'}>
                      {sub.isActive ? 'Active' : 'Paused'}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-1">
                      Next: {sub.nextDelivery}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CustomerDashboard;