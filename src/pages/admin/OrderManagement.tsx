import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  Truck, 
  Package,
  MapPin,
  Phone,
  User,
  Calendar,
  Search,
  Filter,
  Eye
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  items: Array<{
    productName: string;
    quantity: number;
    price: number;
  }>;
  status: 'pending' | 'confirmed' | 'dispatched' | 'delivered' | 'cancelled';
  orderDate: string;
  deliveryDate?: string;
  totalAmount: number;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  deliveryPersonId?: string;
  notes?: string;
}

const AdminOrderManagement = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orderStatusUpdate, setOrderStatusUpdate] = useState('');
  const [adminNotes, setAdminNotes] = useState('');

  // Mock orders data
  const orders: Order[] = [
    {
      id: 'ORD-001',
      customerName: 'John Doe',
      customerPhone: '+1234567890',
      customerAddress: '123 Main St, City, State 12345',
      items: [
        { productName: '14.2kg Bharat Gas', quantity: 2, price: 850 },
        { productName: '5kg Indane', quantity: 1, price: 450 }
      ],
      status: 'pending',
      orderDate: '2024-01-20T10:30:00Z',
      totalAmount: 2150,
      paymentStatus: 'paid'
    },
    {
      id: 'ORD-002',
      customerName: 'Jane Smith',
      customerPhone: '+0987654321',
      customerAddress: '456 Oak Ave, City, State 54321',
      items: [
        { productName: '19kg HP Gas', quantity: 1, price: 1200 }
      ],
      status: 'confirmed',
      orderDate: '2024-01-19T14:15:00Z',
      deliveryDate: '2024-01-21T09:00:00Z',
      totalAmount: 1200,
      paymentStatus: 'paid',
      deliveryPersonId: 'DEL-001'
    },
    {
      id: 'ORD-003',
      customerName: 'Bob Johnson',
      customerPhone: '+1122334455',
      customerAddress: '789 Pine Rd, City, State 67890',
      items: [
        { productName: '35kg Bharat Gas', quantity: 1, price: 2100 }
      ],
      status: 'dispatched',
      orderDate: '2024-01-18T16:45:00Z',
      deliveryDate: '2024-01-20T11:30:00Z',
      totalAmount: 2100,
      paymentStatus: 'paid',
      deliveryPersonId: 'DEL-002'
    }
  ];

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-warning/10 text-warning';
      case 'confirmed': return 'bg-primary/10 text-primary';
      case 'dispatched': return 'bg-info/10 text-info';
      case 'delivered': return 'bg-success/10 text-success';
      case 'cancelled': return 'bg-destructive/10 text-destructive';
      default: return 'bg-muted/10 text-muted-foreground';
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'confirmed': return <CheckCircle className="h-4 w-4" />;
      case 'dispatched': return <Truck className="h-4 w-4" />;
      case 'delivered': return <Package className="h-4 w-4" />;
      case 'cancelled': return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const handleStatusUpdate = (orderId: string, newStatus: string) => {
    setOrderStatusUpdate(newStatus);
    toast({
      title: "Order Status Updated",
      description: `Order ${orderId} has been ${newStatus}. Customer notification sent.`,
    });
    
    if (newStatus === 'confirmed') {
      toast({
        title: "Customer Notified",
        description: "Customer has been notified that their order is confirmed and will be delivered soon.",
      });
    }
  };

  const handleAssignDelivery = (orderId: string, deliveryPersonId: string) => {
    toast({
      title: "Delivery Assigned",
      description: `Order ${orderId} has been assigned to delivery person ${deliveryPersonId}.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Order Management</h1>
        <p className="text-muted-foreground">
          Manage customer orders, track delivery status, and handle order fulfillment
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
        {['pending', 'confirmed', 'dispatched', 'delivered', 'cancelled'].map((status) => {
          const count = orders.filter(order => order.status === status).length;
          return (
            <Card key={status} className="dashboard-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium capitalize">{status}</CardTitle>
                {getStatusIcon(status as Order['status'])}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{count}</div>
                <p className="text-xs text-muted-foreground">
                  {status} orders
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Tabs defaultValue="orders" className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="orders">All Orders</TabsTrigger>
            <TabsTrigger value="pending">Pending Review</TabsTrigger>
            <TabsTrigger value="delivery">Delivery Tracking</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="orders">
          {/* Filters */}
          <Card className="dashboard-card mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search orders by ID or customer name..."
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
                      <SelectItem value="dispatched">Dispatched</SelectItem>
                      <SelectItem value="delivered">Delivered</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    More Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Orders List */}
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <Card key={order.id} className="dashboard-card">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">{order.id}</h3>
                      <p className="text-muted-foreground">{order.customerName}</p>
                    </div>
                    <Badge className={getStatusColor(order.status)}>
                      <span className="flex items-center gap-1">
                        {getStatusIcon(order.status)}
                        {order.status}
                      </span>
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{order.customerName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{order.customerPhone}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                        <span className="text-sm">{order.customerAddress}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-sm">
                        <span className="font-medium">Items:</span>
                        {order.items.map((item, index) => (
                          <div key={index} className="text-muted-foreground">
                            {item.quantity}x {item.productName}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">
                          {new Date(order.orderDate).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="text-sm">
                        <span className="font-medium">Total: ₹{order.totalAmount}</span>
                      </div>
                      <Badge variant={order.paymentStatus === 'paid' ? 'default' : 'secondary'}>
                        {order.paymentStatus}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedOrder(order)}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Order Details - {order.id}</DialogTitle>
                          <DialogDescription>
                            Complete order information and management options
                          </DialogDescription>
                        </DialogHeader>
                        
                        <div className="space-y-6">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>Customer Information</Label>
                              <div className="mt-2 space-y-1 text-sm">
                                <p><strong>Name:</strong> {order.customerName}</p>
                                <p><strong>Phone:</strong> {order.customerPhone}</p>
                                <p><strong>Address:</strong> {order.customerAddress}</p>
                              </div>
                            </div>
                            <div>
                              <Label>Order Information</Label>
                              <div className="mt-2 space-y-1 text-sm">
                                <p><strong>Order Date:</strong> {new Date(order.orderDate).toLocaleString()}</p>
                                <p><strong>Total Amount:</strong> ₹{order.totalAmount}</p>
                                <p><strong>Payment Status:</strong> {order.paymentStatus}</p>
                              </div>
                            </div>
                          </div>

                          <div>
                            <Label>Items Ordered</Label>
                            <div className="mt-2 space-y-2">
                              {order.items.map((item, index) => (
                                <div key={index} className="flex justify-between p-2 border rounded">
                                  <span>{item.quantity}x {item.productName}</span>
                                  <span>₹{item.price * item.quantity}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="status-update">Update Order Status</Label>
                              <Select 
                                value={orderStatusUpdate} 
                                onValueChange={setOrderStatusUpdate}
                              >
                                <SelectTrigger className="mt-2">
                                  <SelectValue placeholder="Select new status" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="confirmed">Confirm Order</SelectItem>
                                  <SelectItem value="dispatched">Mark as Dispatched</SelectItem>
                                  <SelectItem value="delivered">Mark as Delivered</SelectItem>
                                  <SelectItem value="cancelled">Cancel Order</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            <div>
                              <Label htmlFor="admin-notes">Admin Notes</Label>
                              <Textarea 
                                id="admin-notes"
                                placeholder="Add notes for this order..."
                                value={adminNotes}
                                onChange={(e) => setAdminNotes(e.target.value)}
                                className="mt-2"
                              />
                            </div>

                            <div className="flex gap-2">
                              <Button 
                                onClick={() => handleStatusUpdate(order.id, orderStatusUpdate)}
                                disabled={!orderStatusUpdate}
                                className="btn-hero"
                              >
                                Update Status
                              </Button>
                              <Button 
                                variant="outline"
                                onClick={() => handleAssignDelivery(order.id, 'DEL-001')}
                              >
                                Assign Delivery
                              </Button>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>

                    {order.status === 'pending' && (
                      <Button 
                        size="sm"
                        onClick={() => handleStatusUpdate(order.id, 'confirmed')}
                        className="btn-hero"
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Confirm Order
                      </Button>
                    )}

                    {order.status === 'confirmed' && (
                      <Button 
                        size="sm"
                        variant="outline"
                        onClick={() => handleStatusUpdate(order.id, 'dispatched')}
                      >
                        <Truck className="h-4 w-4 mr-1" />
                        Dispatch
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="pending">
          <Card className="dashboard-card">
            <CardHeader>
              <CardTitle>Pending Orders - Requires Action</CardTitle>
              <CardDescription>
                Orders waiting for admin confirmation and processing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {orders.filter(order => order.status === 'pending').map((order) => (
                  <div key={order.id} className="p-4 border rounded-lg bg-warning/5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{order.id} - {order.customerName}</h4>
                        <p className="text-sm text-muted-foreground">
                          {order.items.length} items • ₹{order.totalAmount} • {new Date(order.orderDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          size="sm"
                          onClick={() => handleStatusUpdate(order.id, 'confirmed')}
                          className="btn-hero"
                        >
                          Confirm Order
                        </Button>
                        <Button 
                          size="sm"
                          variant="outline"
                          onClick={() => handleStatusUpdate(order.id, 'cancelled')}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="delivery">
          <Card className="dashboard-card">
            <CardHeader>
              <CardTitle>Delivery Tracking</CardTitle>
              <CardDescription>
                Track orders currently in delivery process
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {orders.filter(order => ['confirmed', 'dispatched'].includes(order.status)).map((order) => (
                  <div key={order.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{order.id} - {order.customerName}</h4>
                      <Badge className={getStatusColor(order.status)}>
                        {getStatusIcon(order.status)}
                        {order.status}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mb-3">
                      <p>Delivery Address: {order.customerAddress}</p>
                      {order.deliveryDate && (
                        <p>Scheduled: {new Date(order.deliveryDate).toLocaleString()}</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <MapPin className="h-4 w-4 mr-1" />
                        Track Location
                      </Button>
                      <Button size="sm" variant="outline">
                        <Phone className="h-4 w-4 mr-1" />
                        Contact Customer
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminOrderManagement;