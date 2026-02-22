import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import StatusBadge from '@/components/common/StatusBadge';
import { Booking } from '@/types';
import { 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  CheckCircle, 
  X, 
  Truck, 
  Package, 
  Clock,
  Phone,
  MapPin,
  User
} from 'lucide-react';

const AdminOrders = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Booking | null>(null);

  // Mock orders data
  const orders: Booking[] = [
    {
      id: 'ORD-001',
      userId: 'user1',
      cylinderId: 'cyl1',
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
        zipCode: '400001',
        coordinates: { lat: 19.0760, lng: 72.8777 }
      },
      scheduledDate: '2024-01-23',
      status: 'pending',
      paymentStatus: 'pending',
      deliveryPersonId: undefined,
      estimatedDelivery: '2024-01-23T14:00:00Z',
      isEmergency: false,
      createdAt: '2024-01-22T10:30:00Z',
      updatedAt: '2024-01-22T10:30:00Z'
    },
    {
      id: 'ORD-002',
      userId: 'user2',
      cylinderId: 'cyl2',
      cylinderDetails: {
        id: 'cyl2',
        type: 'commercial',
        size: '19kg',
        brand: 'HP Gas',
        price: 1200,
        availableStock: 20,
        description: 'Commercial grade cylinder'
      },
      quantity: 2,
      totalAmount: 2450,
      deliveryAddress: {
        id: 'addr2',
        street: '456 Business Park, Unit 5',
        city: 'Delhi',
        state: 'Delhi',
        zipCode: '110001',
        coordinates: { lat: 28.6139, lng: 77.2090 }
      },
      scheduledDate: '2024-01-23',
      status: 'confirmed',
      paymentStatus: 'paid',
      deliveryPersonId: 'del1',
      estimatedDelivery: '2024-01-23T16:00:00Z',
      isEmergency: false,
      createdAt: '2024-01-22T09:15:00Z',
      updatedAt: '2024-01-22T11:20:00Z'
    },
    {
      id: 'ORD-003',
      userId: 'user3',
      cylinderId: 'cyl3',
      cylinderDetails: {
        id: 'cyl3',
        type: 'lpg',
        size: '14.2kg',
        brand: 'Indane',
        price: 850,
        availableStock: 15,
        description: 'Standard domestic LPG cylinder'
      },
      quantity: 1,
      totalAmount: 1000,
      deliveryAddress: {
        id: 'addr3',
        street: '789 Residential Colony, House 12',
        city: 'Bangalore',
        state: 'Karnataka',
        zipCode: '560001',
        coordinates: { lat: 12.9716, lng: 77.5946 }
      },
      scheduledDate: '2024-01-22',
      status: 'out-for-delivery',
      paymentStatus: 'paid',
      deliveryPersonId: 'del2',
      estimatedDelivery: '2024-01-22T18:00:00Z',
      isEmergency: true,
      createdAt: '2024-01-22T08:00:00Z',
      updatedAt: '2024-01-22T14:30:00Z'
    },
    {
      id: 'ORD-004',
      userId: 'user4',
      cylinderId: 'cyl4',
      cylinderDetails: {
        id: 'cyl4',
        type: 'industrial',
        size: '35kg',
        brand: 'Bharat Gas',
        price: 2100,
        availableStock: 12,
        description: 'Heavy-duty industrial cylinder'
      },
      quantity: 3,
      totalAmount: 6350,
      deliveryAddress: {
        id: 'addr4',
        street: '321 Industrial Area, Factory Unit A',
        city: 'Chennai',
        state: 'Tamil Nadu',
        zipCode: '600001',
        coordinates: { lat: 13.0827, lng: 80.2707 }
      },
      scheduledDate: '2024-01-21',
      status: 'delivered',
      paymentStatus: 'paid',
      deliveryPersonId: 'del3',
      actualDelivery: '2024-01-21T15:30:00Z',
      isEmergency: false,
      createdAt: '2024-01-20T16:45:00Z',
      updatedAt: '2024-01-21T15:30:00Z'
    }
  ];

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.cylinderDetails.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusUpdate = (orderId: string, newStatus: string) => {
    // Mock status update
    console.log(`Updating order ${orderId} to status: ${newStatus}`);
    // Here you would typically call an API to update the order status
  };

  const handleAssignDelivery = (orderId: string, deliveryPersonId: string) => {
    // Mock delivery assignment
    console.log(`Assigning order ${orderId} to delivery person: ${deliveryPersonId}`);
    // Here you would typically call an API to assign the delivery person
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'assigned': return 'bg-purple-100 text-purple-800';
      case 'out-for-delivery': return 'bg-orange-100 text-orange-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Order Management</h1>
        <p className="text-muted-foreground">
          Monitor and manage all customer orders from a centralized dashboard
        </p>
      </div>

      {/* Filters and Search */}
      <Card className="dashboard-card mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search orders by ID or customer..."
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
                  <SelectItem value="assigned">Assigned</SelectItem>
                  <SelectItem value="out-for-delivery">Out for Delivery</SelectItem>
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

      {/* Orders Table */}
      <Card className="dashboard-card">
        <CardHeader>
          <CardTitle>Orders ({filteredOrders.length})</CardTitle>
          <CardDescription>
            Manage customer orders and track delivery progress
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
                        {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <StatusBadge status={order.status} />
                    <p className="text-sm font-medium mt-1">₹{order.totalAmount}</p>
                    <Badge variant={order.paymentStatus === 'paid' ? 'default' : 'secondary'} className="text-xs mt-1">
                      {order.paymentStatus}
                    </Badge>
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
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Scheduled</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(order.scheduledDate).toLocaleDateString()}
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
                    onClick={() => setSelectedOrder(order)}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View Details
                  </Button>
                  
                  {order.status === 'pending' && (
                    <Button 
                      size="sm" 
                      onClick={() => handleStatusUpdate(order.id, 'confirmed')}
                    >
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Confirm
                    </Button>
                  )}
                  
                  {order.status === 'confirmed' && !order.deliveryPersonId && (
                    <Button 
                      size="sm" 
                      className="btn-secondary"
                      onClick={() => handleAssignDelivery(order.id, 'del1')}
                    >
                      <Truck className="h-4 w-4 mr-1" />
                      Assign Delivery
                    </Button>
                  )}
                  
                  <Button size="sm" variant="outline">
                    <Phone className="h-4 w-4 mr-1" />
                    Contact
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Order Details Modal would go here */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Order Details - {selectedOrder.id}</CardTitle>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setSelectedOrder(null)}
              >
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-2">Product Information</h4>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p><strong>Type:</strong> {selectedOrder.cylinderDetails.size} {selectedOrder.cylinderDetails.brand}</p>
                    <p><strong>Quantity:</strong> {selectedOrder.quantity}</p>
                    <p><strong>Unit Price:</strong> ₹{selectedOrder.cylinderDetails.price}</p>
                    <p><strong>Total Amount:</strong> ₹{selectedOrder.totalAmount}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Delivery Address</h4>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p>{selectedOrder.deliveryAddress.street}</p>
                    <p>{selectedOrder.deliveryAddress.city}, {selectedOrder.deliveryAddress.state} {selectedOrder.deliveryAddress.zipCode}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Order Status</h4>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <StatusBadge status={selectedOrder.status} />
                      {selectedOrder.isEmergency && (
                        <Badge variant="destructive">Emergency</Badge>
                      )}
                    </div>
                    <p><strong>Payment:</strong> {selectedOrder.paymentStatus}</p>
                    <p><strong>Scheduled:</strong> {new Date(selectedOrder.scheduledDate).toLocaleDateString()}</p>
                    {selectedOrder.estimatedDelivery && (
                      <p><strong>Estimated Delivery:</strong> {new Date(selectedOrder.estimatedDelivery).toLocaleString()}</p>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;