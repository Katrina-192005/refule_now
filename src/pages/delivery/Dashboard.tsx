import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { SimpleBarChart } from '@/components/charts/SimpleChart';
import StatusBadge from '@/components/common/StatusBadge';
import { useAuth } from '@/contexts/AuthContext';
import { 
  MapPin, 
  Package, 
  Clock, 
  CheckCircle, 
  Navigation,
  Star,
  Truck,
  Route,
  Phone,
  AlertCircle,
  Calendar,
  TrendingUp,
  Target
} from 'lucide-react';

const DeliveryDashboard = () => {
  const { user } = useAuth();

  // Mock data for delivery person
  const assignedOrders = [
    {
      id: 'ORD-001',
      customer: 'John Doe',
      address: '123 Main St, Downtown',
      product: '14.2kg LPG',
      status: 'assigned' as const,
      timeSlot: '10:00 AM - 12:00 PM',
      priority: 'normal',
      phone: '+91 98765 43210',
      distance: '2.5 km'
    },
    {
      id: 'ORD-002',
      customer: 'Jane Smith',
      address: '456 Oak Ave, Sector 5',
      product: '19kg Commercial',
      status: 'out-for-delivery' as const,
      timeSlot: '2:00 PM - 4:00 PM',
      priority: 'high',
      phone: '+91 98765 43211',
      distance: '3.8 km'
    },
    {
      id: 'ORD-003',
      customer: 'Mike Johnson',
      address: '789 Pine Rd, Industrial Area',
      product: '35kg Industrial',
      status: 'assigned' as const,
      timeSlot: '4:00 PM - 6:00 PM',
      priority: 'emergency',
      phone: '+91 98765 43212',
      distance: '5.2 km'
    }
  ];

  const weeklyStats = [
    { name: 'Mon', value: 8 },
    { name: 'Tue', value: 12 },
    { name: 'Wed', value: 10 },
    { name: 'Thu', value: 15 },
    { name: 'Fri', value: 13 },
    { name: 'Sat', value: 9 },
    { name: 'Sun', value: 7 }
  ];

  const todaysStats = {
    assigned: 5,
    completed: 3,
    pending: 2,
    earnings: 850
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'emergency':
        return 'text-destructive';
      case 'high':
        return 'text-warning';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Welcome, {user?.firstName}! 🚛
        </h1>
        <p className="text-muted-foreground">
          Manage your delivery routes and track your performance.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="dashboard-card group cursor-pointer hover:scale-105 transition-transform">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Route Navigation</CardTitle>
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Navigation className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">Navigate</p>
            <p className="text-xs text-muted-foreground">
              Optimized delivery routes
            </p>
            <Button className="w-full mt-3 btn-hero" asChild>
              <Link to="/delivery/route">
                <Navigation className="mr-2 h-4 w-4" />
                View Route
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="dashboard-card group cursor-pointer hover:scale-105 transition-transform">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Update Status</CardTitle>
            <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center group-hover:bg-success/20 transition-colors">
              <CheckCircle className="h-4 w-4 text-success" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-success">Status</p>
            <p className="text-xs text-muted-foreground">
              Update delivery status
            </p>
            <Button className="w-full mt-3 btn-secondary" asChild>
              <Link to="/delivery/update">
                <CheckCircle className="mr-2 h-4 w-4" />
                Update
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="dashboard-card group cursor-pointer hover:scale-105 transition-transform">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Support</CardTitle>
            <div className="w-8 h-8 bg-warning/10 rounded-full flex items-center justify-center group-hover:bg-warning/20 transition-colors">
              <Phone className="h-4 w-4 text-warning" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-warning">Help</p>
            <p className="text-xs text-muted-foreground">
              Contact support team
            </p>
            <Button variant="outline" className="w-full mt-3" asChild>
              <Link to="/delivery/support">
                <Phone className="mr-2 h-4 w-4" />
                Contact
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Assigned Today</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todaysStats.assigned}</div>
            <p className="text-xs text-muted-foreground">
              Orders to deliver
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{todaysStats.completed}</div>
            <p className="text-xs text-muted-foreground">
              Successful deliveries
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{todaysStats.pending}</div>
            <p className="text-xs text-muted-foreground">
              Orders remaining
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Earnings</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{todaysStats.earnings}</div>
            <p className="text-xs text-muted-foreground">
              Delivery commissions
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Progress Bar */}
      <Card className="dashboard-card mb-8">
        <CardHeader>
          <CardTitle>Today's Progress</CardTitle>
          <CardDescription>
            {todaysStats.completed} of {todaysStats.assigned} deliveries completed
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Progress 
            value={(todaysStats.completed / todaysStats.assigned) * 100} 
            className="w-full h-3"
          />
          <div className="flex justify-between text-sm text-muted-foreground mt-2">
            <span>{todaysStats.completed} completed</span>
            <span>{Math.round((todaysStats.completed / todaysStats.assigned) * 100)}% progress</span>
            <span>{todaysStats.pending} remaining</span>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Assigned Orders */}
        <Card className="dashboard-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Today's Deliveries</CardTitle>
              <Button variant="outline" size="sm" asChild>
                <Link to="/delivery/orders">View All</Link>
              </Button>
            </div>
            <CardDescription>Your assigned delivery orders for today</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {assignedOrders.map((order) => (
                <div key={order.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium">{order.customer}</p>
                        {order.priority === 'emergency' && (
                          <Badge variant="destructive" className="text-xs">EMERGENCY</Badge>
                        )}
                        {order.priority === 'high' && (
                          <Badge variant="secondary" className="text-xs">HIGH</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{order.product}</p>
                    </div>
                    <StatusBadge status={order.status} />
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{order.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{order.timeSlot}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Route className="h-4 w-4 text-muted-foreground" />
                      <span>{order.distance}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Phone className="h-4 w-4 mr-1" />
                      Call
                    </Button>
                    <Button size="sm" className="flex-1">
                      <Navigation className="h-4 w-4 mr-1" />
                      Navigate
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weekly Performance */}
        <Card className="dashboard-card">
          <CardHeader>
            <CardTitle>Weekly Performance</CardTitle>
            <CardDescription>Your delivery count for the past 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <SimpleBarChart data={weeklyStats} />
            <div className="mt-4 grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-primary">74</p>
                <p className="text-sm text-muted-foreground">This Week</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-success">4.8</p>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DeliveryDashboard;