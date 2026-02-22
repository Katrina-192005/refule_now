import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Star, ArrowLeft, Package, MapPin, Calendar, Truck, CreditCard, Phone, MessageCircle, RotateCcw, Download } from 'lucide-react';
import StatusBadge from '@/components/common/StatusBadge';
import { useToast } from '@/hooks/use-toast';

const OrderDetails = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  // Mock order data - in real app, fetch based on orderId
  const order = {
    id: orderId || 'ORD-001',
    customerName: 'John Doe',
    cylinderDetails: {
      id: 'cyl1',
      type: 'lpg',
      size: '14.2kg',
      brand: 'Bharat Gas',
      price: 850,
      availableStock: 25,
      description: 'Standard domestic LPG cylinder'
    },
    quantity: 2,
    totalAmount: 1850,
    deliveryAddress: {
      id: 'addr1',
      street: '123 Main Street, Apartment 2B',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400001'
    },
    scheduledDate: '2024-01-15',
    status: 'delivered' as const,
    paymentStatus: 'paid' as const,
    deliveryPersonId: 'del1',
    deliveryPersonName: 'Rajesh Kumar',
    deliveryPersonPhone: '+91 98765 43210',
    actualDelivery: '2024-01-15T14:30:00Z',
    isEmergency: false,
    createdAt: '2024-01-14T10:30:00Z',
    updatedAt: '2024-01-15T14:30:00Z',
    orderItems: [
      { name: '14.2kg Bharat Gas LPG', price: 850, quantity: 2 }
    ],
    deliveryFee: 50,
    emergencyFee: 0,
    discount: 0,
    subtotal: 1700,
    feedback: {
      id: 'fb1',
      bookingId: orderId || 'ORD-001',
      userId: 'user1',
      rating: 5,
      comment: 'Excellent service! Delivered on time.',
      deliveryPersonRating: 5,
      createdAt: '2024-01-15T15:00:00Z'
    }
  };

  const trackingSteps = [
    { status: 'pending', label: 'Order Placed', time: '2024-01-14 10:30 AM', completed: true },
    { status: 'confirmed', label: 'Order Confirmed', time: '2024-01-14 11:15 AM', completed: true },
    { status: 'assigned', label: 'Assigned to Delivery', time: '2024-01-15 09:00 AM', completed: true },
    { status: 'out-for-delivery', label: 'Out for Delivery', time: '2024-01-15 01:00 PM', completed: true },
    { status: 'delivered', label: 'Delivered', time: '2024-01-15 02:30 PM', completed: true }
  ];

  const submitFeedback = () => {
    toast({
      title: "Feedback Submitted",
      description: "Thank you for your feedback!",
    });
  };

  const reorderItems = () => {
    toast({
      title: "Added to Cart",
      description: "Items have been added to your cart.",
    });
    navigate('/cart');
  };

  const downloadInvoice = () => {
    toast({
      title: "Download Started",
      description: "Invoice is being downloaded...",
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button variant="outline" onClick={() => navigate('/history')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to History
        </Button>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Order Details</h1>
            <p className="text-muted-foreground">Order #{order.id}</p>
          </div>
          <div className="text-right">
            <StatusBadge status={order.status} />
            <p className="text-sm text-muted-foreground mt-1">
              Placed on {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Items */}
          <Card className="dashboard-card">
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
              <CardDescription>Items in this order</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 border rounded-lg">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Package className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{order.cylinderDetails.size} {order.cylinderDetails.brand}</h3>
                    <p className="text-sm text-muted-foreground">{order.cylinderDetails.description}</p>
                    <p className="text-sm text-muted-foreground">Quantity: {order.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">₹{order.cylinderDetails.price}</p>
                    <p className="text-sm text-muted-foreground">per unit</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Tracking */}
          <Card className="dashboard-card">
            <CardHeader>
              <CardTitle>Order Tracking</CardTitle>
              <CardDescription>Real-time status of your order</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trackingSteps.map((step, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.completed ? 'bg-success text-success-foreground' : 'bg-muted text-muted-foreground'
                    }`}>
                      {step.completed ? '✓' : index + 1}
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${step.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {step.label}
                      </p>
                      <p className="text-sm text-muted-foreground">{step.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Delivery Information */}
          <Card className="dashboard-card">
            <CardHeader>
              <CardTitle>Delivery Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-1" />
                  <div>
                    <p className="font-medium">Delivery Address</p>
                    <p className="text-sm text-muted-foreground">
                      {order.deliveryAddress.street}<br />
                      {order.deliveryAddress.city}, {order.deliveryAddress.state} {order.deliveryAddress.zipCode}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-1" />
                  <div>
                    <p className="font-medium">Delivery Date</p>
                    <p className="text-sm text-muted-foreground">
                      {order.actualDelivery 
                        ? new Date(order.actualDelivery).toLocaleString()
                        : new Date(order.scheduledDate).toLocaleDateString()
                      }
                    </p>
                  </div>
                </div>
                
                {order.deliveryPersonName && (
                  <div className="flex items-start gap-2">
                    <Truck className="h-5 w-5 text-muted-foreground mt-1" />
                    <div>
                      <p className="font-medium">Delivery Person</p>
                      <p className="text-sm text-muted-foreground">{order.deliveryPersonName}</p>
                      <p className="text-sm text-muted-foreground">{order.deliveryPersonPhone}</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Customer Feedback */}
          {order.feedback ? (
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Your Feedback</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-5 w-5 ${
                        i < order.feedback!.rating 
                          ? 'text-yellow-400 fill-yellow-400' 
                          : 'text-gray-300'
                      }`} 
                    />
                  ))}
                  <span className="text-sm text-muted-foreground">({order.feedback.rating}/5)</span>
                </div>
                <p className="text-sm text-muted-foreground">{order.feedback.comment}</p>
              </CardContent>
            </Card>
          ) : order.status === 'delivered' && (
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Rate Your Experience</CardTitle>
                <CardDescription>Help us improve our service</CardDescription>
              </CardHeader>
              <CardContent>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="btn-secondary">
                      <Star className="h-4 w-4 mr-2" />
                      Rate & Review
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Rate Your Order</DialogTitle>
                      <DialogDescription>
                        Please rate your experience with this order
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium mb-2">Overall Rating</p>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-6 w-6 cursor-pointer ${
                                star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                              }`}
                              onClick={() => setRating(star)}
                            />
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium mb-2">Comments (Optional)</p>
                        <Textarea
                          value={feedback}
                          onChange={(e) => setFeedback(e.target.value)}
                          placeholder="Share your experience..."
                          rows={3}
                        />
                      </div>
                      <Button onClick={submitFeedback} className="w-full btn-hero">
                        Submit Feedback
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Order Summary */}
          <Card className="dashboard-card">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{order.subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>₹{order.deliveryFee}</span>
                </div>
                {order.emergencyFee > 0 && (
                  <div className="flex justify-between">
                    <span>Emergency Fee</span>
                    <span>₹{order.emergencyFee}</span>
                  </div>
                )}
                {order.discount > 0 && (
                  <div className="flex justify-between text-success">
                    <span>Discount</span>
                    <span>-₹{order.discount}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>₹{order.totalAmount}</span>
                </div>
              </div>
              
              <div className="space-y-2 pt-4">
                <div className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Payment Status: </span>
                  <Badge className={order.paymentStatus === 'paid' ? 'status-delivered' : 'status-pending'}>
                    {order.paymentStatus}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="dashboard-card">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button onClick={reorderItems} className="w-full" variant="outline">
                <RotateCcw className="h-4 w-4 mr-2" />
                Reorder Items
              </Button>
              
              <Button onClick={downloadInvoice} className="w-full" variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Download Invoice
              </Button>
              
              {order.deliveryPersonPhone && ['out-for-delivery', 'assigned'].includes(order.status) && (
                <>
                  <Button className="w-full" variant="outline">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Delivery Person
                  </Button>
                  <Button className="w-full" variant="outline">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Track Live
                  </Button>
                </>
              )}
            </CardContent>
          </Card>

          {/* Support */}
          <Card className="dashboard-card">
            <CardHeader>
              <CardTitle>Need Help?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full" variant="outline">
                <MessageCircle className="h-4 w-4 mr-2" />
                Contact Support
              </Button>
              <Button className="w-full" variant="outline">
                <Phone className="h-4 w-4 mr-2" />
                Call +91 1800-XXX-XXXX
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;