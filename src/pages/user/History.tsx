import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import StatusBadge from '@/components/common/StatusBadge';
import { Booking } from '@/types';
import { 
  Search, 
  Filter, 
  Eye, 
  Download, 
  Calendar, 
  MapPin, 
  Package, 
  Star,
  Phone,
  MessageCircle,
  Truck,
  Clock,
  CheckCircle,
  TrendingUp
} from 'lucide-react';

const CustomerHistory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Booking | null>(null);

  // Mock order history data
  const orderHistory: (Booking & { customerName: string })[] = [
    {
      id: 'ORD-001',
      userId: 'user1',
      cylinderId: 'cyl1',
      customerName: 'Current User',
      cylinderDetails: {
        id: 'cyl1',
        type: 'lpg',
        size: '14.2kg',
        brand: 'Bharat Gas',
        price: 850,
        availableStock: 25,
        description: 'Standard domestic LPG cylinder'
      },
      quantity: 1,
      totalAmount: 900,
      deliveryAddress: {
        id: 'addr1',
        street: '123 Main Street, Apartment 2B',
        city: 'Mumbai',
        state: 'Maharashtra',
        zipCode: '400001'
      },
      scheduledDate: '2024-01-15',
      status: 'delivered',
      paymentStatus: 'paid',
      deliveryPersonId: 'del1',
      actualDelivery: '2024-01-15T14:30:00Z',
      isEmergency: false,
      createdAt: '2024-01-14T10:30:00Z',
      updatedAt: '2024-01-15T14:30:00Z',
      feedback: {
        id: 'fb1',
        bookingId: 'ORD-001',
        userId: 'user1',
        rating: 5,
        comment: 'Excellent service! Delivered on time and the delivery person was very professional.',
        deliveryPersonRating: 5,
        createdAt: '2024-01-15T15:00:00Z'
      }
    },
    {
      id: 'ORD-002',
      userId: 'user1',
      cylinderId: 'cyl2',
      customerName: 'Current User',
      cylinderDetails: {
        id: 'cyl2',
        type: 'lpg',
        size: '14.2kg',
        brand: 'Indane',
        price: 850,
        availableStock: 15,
        description: 'Standard domestic LPG cylinder'
      },
      quantity: 1,
      totalAmount: 900,
      deliveryAddress: {
        id: 'addr1',
        street: '123 Main Street, Apartment 2B',
        city: 'Mumbai',
        state: 'Maharashtra',
        zipCode: '400001'
      },
      scheduledDate: '2024-01-20',
      status: 'out-for-delivery',
      paymentStatus: 'paid',
      deliveryPersonId: 'del2',
      estimatedDelivery: '2024-01-20T16:00:00Z',
      isEmergency: false,
      createdAt: '2024-01-19T09:15:00Z',
      updatedAt: '2024-01-20T13:45:00Z'
    },
    {
      id: 'ORD-003',
      userId: 'user1',
      cylinderId: 'cyl3',
      customerName: 'Current User',
      cylinderDetails: {
        id: 'cyl3',
        type: 'commercial',
        size: '19kg',
        brand: 'HP Gas',
        price: 1200,
        availableStock: 20,
        description: 'Commercial grade cylinder'
      },
      quantity: 1,
      totalAmount: 1300,
      deliveryAddress: {
        id: 'addr2',
        street: '456 Business Center, Office 12',
        city: 'Mumbai',
        state: 'Maharashtra',
        zipCode: '400002'
      },
      scheduledDate: '2024-01-10',
      status: 'delivered',
      paymentStatus: 'paid',
      deliveryPersonId: 'del1',
      actualDelivery: '2024-01-10T11:20:00Z',
      isEmergency: false,
      createdAt: '2024-01-09T14:20:00Z',
      updatedAt: '2024-01-10T11:20:00Z',
      feedback: {
        id: 'fb2',
        bookingId: 'ORD-003',
        userId: 'user1',
        rating: 4,
        comment: 'Good service, but delivery was slightly delayed.',
        deliveryPersonRating: 4,
        createdAt: '2024-01-10T12:00:00Z'
      }
    },
    {
      id: 'ORD-004',
      userId: 'user1',
      cylinderId: 'cyl1',
      customerName: 'Current User',
      cylinderDetails: {
        id: 'cyl1',
        type: 'lpg',
        size: '14.2kg',
        brand: 'Bharat Gas',
        price: 850,
        availableStock: 25,
        description: 'Standard domestic LPG cylinder'
      },
      quantity: 1,
      totalAmount: 1000,
      deliveryAddress: {
        id: 'addr1',
        street: '123 Main Street, Apartment 2B',
        city: 'Mumbai',
        state: 'Maharashtra',
        zipCode: '400001'
      },
      scheduledDate: '2024-01-05',
      status: 'delivered',
      paymentStatus: 'paid',
      deliveryPersonId: 'del3',
      actualDelivery: '2024-01-05T13:15:00Z',
      isEmergency: true,
      createdAt: '2024-01-05T11:30:00Z',
      updatedAt: '2024-01-05T13:15:00Z',
      feedback: {
        id: 'fb3',
        bookingId: 'ORD-004',
        userId: 'user1',
        rating: 5,
        comment: 'Emergency delivery was super fast! Thank you for the prompt service.',
        deliveryPersonRating: 5,
        createdAt: '2024-01-05T14:00:00Z'
      }
    }
  ];

  const filteredOrders = orderHistory.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.cylinderDetails.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getOrderStats = () => {
    const total = orderHistory.length;
    const delivered = orderHistory.filter(o => o.status === 'delivered').length;
    const pending = orderHistory.filter(o => ['pending', 'confirmed', 'assigned', 'out-for-delivery'].includes(o.status)).length;
    const totalSpent = orderHistory.filter(o => o.paymentStatus === 'paid').reduce((sum, o) => sum + o.totalAmount, 0);
    
    return { total, delivered, pending, totalSpent };
  };

  const stats = getOrderStats();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Order History</h1>
        <p className="text-muted-foreground">
          Track all your past and current gas cylinder orders
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              All time orders
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Delivered</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{stats.delivered}</div>
            <p className="text-xs text-muted-foreground">
              Successfully completed
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Orders</CardTitle>
            <Clock className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{stats.pending}</div>
            <p className="text-xs text-muted-foreground">
              In progress
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{stats.totalSpent.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              All time spending
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="dashboard-card mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search orders by ID or brand..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="out-for-delivery">Out for Delivery</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <Card className="dashboard-card">
        <CardHeader>
          <CardTitle>Your Orders ({filteredOrders.length})</CardTitle>
          <CardDescription>
            Complete history of your gas cylinder orders
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div 
                key={order.id} 
                className="border rounded-lg p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Package className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold flex items-center gap-2">
                        {order.id}
                        {order.isEmergency && (
                          <Badge variant="destructive" className="text-xs">EMERGENCY</Badge>
                        )}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {order.cylinderDetails.size} {order.cylinderDetails.brand} × {order.quantity}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Ordered on {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <StatusBadge status={order.status} />
                    <p className="text-sm font-medium mt-1">₹{order.totalAmount}</p>
                    {order.feedback && (
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-3 w-3 ${
                              i < order.feedback!.rating 
                                ? 'text-yellow-400 fill-yellow-400' 
                                : 'text-gray-300'
                            }`} 
                          />
                        ))}
                        <span className="text-xs text-muted-foreground ml-1">
                          ({order.feedback.rating}/5)
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Delivery Address</p>
                      <p className="text-sm text-muted-foreground">
                        {order.deliveryAddress.city}, {order.deliveryAddress.state}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">
                        {order.status === 'delivered' ? 'Delivered' : 'Scheduled'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {order.actualDelivery 
                          ? new Date(order.actualDelivery).toLocaleDateString()
                          : new Date(order.scheduledDate).toLocaleDateString()
                        }
                      </p>
                    </div>
                  </div>
                  {order.deliveryPersonId && (
                    <div className="flex items-center gap-2">
                      <Truck className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Delivery Person</p>
                        <p className="text-sm text-muted-foreground">ID: {order.deliveryPersonId}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => window.location.href = `/order/${order.id}`}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View Details
                  </Button>
                  
                  {order.status === 'delivered' && !order.feedback && (
                    <Button size="sm" className="btn-secondary">
                      <Star className="h-4 w-4 mr-1" />
                      Rate Order
                    </Button>
                  )}
                  
                  {order.status === 'delivered' && (
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => window.location.href = '/cart'}
                    >
                      <MessageCircle className="h-4 w-4 mr-1" />
                      Reorder
                    </Button>
                  )}
                  
                  {['out-for-delivery', 'assigned'].includes(order.status) && (
                    <Button size="sm" variant="outline">
                      <MapPin className="h-4 w-4 mr-1" />
                      Track
                    </Button>
                  )}
                </div>

                {order.feedback && (
                  <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                    <p className="text-sm font-medium mb-1">Your Review:</p>
                    <p className="text-sm text-muted-foreground">{order.feedback.comment}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredOrders.length === 0 && (
            <div className="text-center py-8">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                {searchTerm || statusFilter !== 'all' 
                  ? 'No orders match your search criteria' 
                  : 'No orders found. Start by booking your first gas cylinder!'
                }
              </p>
              {!searchTerm && statusFilter === 'all' && (
                <Button className="mt-4 btn-hero" onClick={() => window.location.href = '/book'}>
                  Book Now
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CustomerHistory;