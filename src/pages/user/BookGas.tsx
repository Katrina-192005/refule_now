import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { useBooking } from '@/contexts/BookingContext';
import { GasCylinder } from '@/types';
import PromotionCard from '@/components/layout/PromotionCard';
import { 
  Fuel, 
  Clock, 
  MapPin, 
  CreditCard, 
  Shield, 
  Zap, 
  CheckCircle,
  Calendar,
  AlertCircle,
  Plus,
  Minus
} from 'lucide-react';

interface BookingFormData {
  cylinderType: string;
  quantity: number;
  deliveryAddress: string;
  deliveryDate: string;
  timeSlot: string;
  isEmergency: boolean;
  specialInstructions: string;
  paymentMethod: string;
}

const addToCart = (cylinder: GasCylinder, quantity: number, isEmergency: boolean) => {
  // Add to cart functionality
  return {
    id: Date.now().toString(),
    cylinderId: cylinder.id,
    type: cylinder.type,
    size: cylinder.size,
    brand: cylinder.brand,
    price: cylinder.price,
    quantity,
    deliveryType: isEmergency ? 'emergency' : 'standard'
  };
};

const BookGas = () => {
  const [selectedCylinder, setSelectedCylinder] = useState<GasCylinder | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isEmergency, setIsEmergency] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<BookingFormData>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { canBookGas, recordBooking, getBookingCount } = useBooking();

  // Mock available promotions
  const availablePromotions = [
    {
      id: '1',
      code: 'WELCOME20',
      description: 'Welcome offer - 20% off on your first order',
      discountType: 'percentage' as const,
      discountValue: 20,
      minOrderAmount: 500,
      validFrom: '2024-01-01',
      validUntil: '2024-12-31',
      maxDiscount: 200,
      isActive: true,
      usageLimit: 1000,
      usedCount: 245
    },
    {
      id: '2', 
      code: 'SAVE50',
      description: 'Flat ₹50 off on orders above ₹800',
      discountType: 'fixed' as const,
      discountValue: 50,
      minOrderAmount: 800,
      validFrom: '2024-01-01',
      validUntil: '2024-06-30',
      maxDiscount: 50,
      isActive: true,
      usageLimit: 500,
      usedCount: 123
    }
  ];

  const gasCylinders: GasCylinder[] = [
    {
      id: '1',
      type: 'lpg',
      size: '14.2kg',
      brand: 'Bharat Gas',
      price: 850,
      availableStock: 25,
      description: 'Standard domestic LPG cylinder for home cooking'
    },
    {
      id: '2',
      type: 'lpg',
      size: '5kg',
      brand: 'Indane',
      price: 450,
      availableStock: 15,
      description: 'Compact LPG cylinder ideal for small families'
    },
    {
      id: '3',
      type: 'commercial',
      size: '19kg',
      brand: 'HP Gas',
      price: 1200,
      availableStock: 20,
      description: 'Commercial grade cylinder for restaurants and businesses'
    },
    {
      id: '4',
      type: 'industrial',
      size: '35kg',
      brand: 'Bharat Gas',
      price: 2100,
      availableStock: 12,
      description: 'Heavy-duty industrial cylinder for manufacturing'
    },
    {
      id: '5',
      type: 'industrial',
      size: '47.5kg',
      brand: 'Indane',
      price: 2800,
      availableStock: 8,
      description: 'Extra large industrial cylinder for heavy operations'
    }
  ];

  const timeSlots = [
    '9:00 AM - 11:00 AM',
    '11:00 AM - 1:00 PM',
    '1:00 PM - 3:00 PM',
    '3:00 PM - 5:00 PM',
    '5:00 PM - 7:00 PM'
  ];

  const onSubmit = async (data: BookingFormData) => {
    if (!selectedCylinder) {
      toast({
        title: "Selection Required",
        description: "Please select a gas cylinder type.",
        variant: "destructive"
      });
      return;
    }

    // Check booking limits (1 per month, 12 per year)
    const bookingCheck = canBookGas();
    if (!bookingCheck.allowed) {
      toast({
        title: "Booking Limit Reached",
        description: bookingCheck.message,
        variant: "destructive"
      });
      return;
    }

    try {
      // Mock booking submission
      await new Promise(resolve => setTimeout(resolve, 1500));

      const bookingId = 'ORD-' + Date.now().toString().slice(-6);
      
      // Record the booking to update limits
      recordBooking();
      
      toast({
        title: "Booking Confirmed! 🎉",
        description: `Your order ${bookingId} has been placed successfully. You have booked ${getBookingCount()} of 12 cylinders this year.`,
        duration: 5000,
      });

      navigate('/dashboard', { 
        state: { 
          newBooking: {
            id: bookingId,
            cylinderType: `${selectedCylinder.size} ${selectedCylinder.brand}`,
            quantity,
            totalAmount: selectedCylinder.price * quantity + (isEmergency ? 100 : 0),
            isEmergency
          }
        }
      });
    } catch (error) {
      toast({
        title: "Booking Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    }
  };

  const calculateTotal = () => {
    if (!selectedCylinder) return 0;
    const subtotal = selectedCylinder.price * quantity;
    const emergencyFee = isEmergency ? 100 : 0;
    const deliveryFee = 50;
    let discount = 0;
    
    if (appliedPromo) {
      const promo = availablePromotions.find(p => p.code === appliedPromo);
      if (promo && subtotal >= promo.minOrderAmount) {
        if (promo.discountType === 'percentage') {
          discount = (subtotal * promo.discountValue) / 100;
        } else {
          discount = promo.discountValue;
        }
      }
    }
    
    return Math.max(0, subtotal + emergencyFee + deliveryFee - discount);
  };

  const getDiscount = () => {
    if (!selectedCylinder || !appliedPromo) return 0;
    const promo = availablePromotions.find(p => p.code === appliedPromo);
    if (!promo) return 0;
    
    const subtotal = selectedCylinder.price * quantity;
    if (subtotal < promo.minOrderAmount) return 0;
    
    if (promo.discountType === 'percentage') {
      return (subtotal * promo.discountValue) / 100;
    }
    return promo.discountValue;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Book Gas Cylinder</h1>
          <p className="text-muted-foreground">
            Select your preferred gas cylinder and schedule delivery
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cylinder Selection */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Fuel className="h-5 w-5" />
                  Select Gas Cylinder
                </CardTitle>
                <CardDescription>
                  Choose the type and size of gas cylinder you need
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {gasCylinders.map((cylinder) => (
                    <div
                      key={cylinder.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
                        selectedCylinder?.id === cylinder.id
                          ? 'border-primary bg-primary/5 shadow-md'
                          : 'border-border hover:border-primary/50'
                      }`}
                      onClick={() => setSelectedCylinder(cylinder)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold">{cylinder.size} {cylinder.brand}</h4>
                          <p className="text-sm text-muted-foreground capitalize">
                            {cylinder.type} Cylinder
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">₹{cylinder.price}</p>
                          <Badge variant={cylinder.availableStock > 10 ? 'default' : 'secondary'} className="text-xs">
                            {cylinder.availableStock} in stock
                          </Badge>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{cylinder.description}</p>
                      
                      {selectedCylinder?.id === cylinder.id && (
                        <div className="mt-4 pt-4 border-t">
                          <div className="flex items-center justify-between">
                            <Label htmlFor="quantity">Quantity:</Label>
                            <div className="flex items-center gap-2">
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                disabled={quantity <= 1}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-12 text-center font-medium">{quantity}</span>
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => setQuantity(Math.min(cylinder.availableStock, quantity + 1))}
                                disabled={quantity >= cylinder.availableStock}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Delivery Details */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Delivery Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="deliveryAddress">Delivery Address</Label>
                    <Textarea
                      id="deliveryAddress"
                      placeholder="Enter complete delivery address with landmarks"
                      {...register('deliveryAddress', { required: 'Address is required' })}
                      className={errors.deliveryAddress ? 'border-destructive' : ''}
                    />
                    {errors.deliveryAddress && (
                      <p className="text-sm text-destructive">{errors.deliveryAddress.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="deliveryDate">Delivery Date</Label>
                      <Input
                        id="deliveryDate"
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        {...register('deliveryDate', { required: 'Date is required' })}
                        className={errors.deliveryDate ? 'border-destructive' : ''}
                      />
                      {errors.deliveryDate && (
                        <p className="text-sm text-destructive">{errors.deliveryDate.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timeSlot">Preferred Time</Label>
                      <Select onValueChange={(value) => setValue('timeSlot', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select time slot" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((slot) => (
                            <SelectItem key={slot} value={slot}>
                              {slot}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="specialInstructions">Special Instructions (Optional)</Label>
                    <Textarea
                      id="specialInstructions"
                      placeholder="Any special delivery instructions or notes"
                      {...register('specialInstructions')}
                    />
                  </div>

                  {/* Emergency Booking */}
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="emergency"
                      checked={isEmergency}
                      onCheckedChange={(checked) => setIsEmergency(!!checked)}
                    />
                    <Label htmlFor="emergency" className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-destructive" />
                      Emergency Delivery (+₹100)
                    </Label>
                  </div>
                  {isEmergency && (
                    <Alert>
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>
                        Emergency delivery will be processed within 2 hours. Additional charges apply.
                      </AlertDescription>
                    </Alert>
                  )}
                </form>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { id: 'cod', label: 'Cash on Delivery', description: 'Pay when cylinder is delivered' },
                    { id: 'card', label: 'Credit/Debit Card', description: 'Secure online payment' },
                    { id: 'upi', label: 'UPI Payment', description: 'Pay using UPI apps' },
                    { id: 'wallet', label: 'Digital Wallet', description: 'PayTM, PhonePe, etc.' }
                  ].map((method) => (
                    <div key={method.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
                      <input
                        type="radio"
                        id={method.id}
                        value={method.id}
                        {...register('paymentMethod', { required: 'Payment method is required' })}
                        className="w-4 h-4 text-primary"
                      />
                      <div className="flex-1">
                        <label htmlFor={method.id} className="cursor-pointer">
                          <p className="font-medium">{method.label}</p>
                          <p className="text-sm text-muted-foreground">{method.description}</p>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Available Promotions */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>🎉</span>
                  Available Promotions
                </CardTitle>
                <CardDescription>
                  Apply these offers to save on your order
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-3">
                  {availablePromotions.map((promo) => (
                    <PromotionCard
                      key={promo.id}
                      promotion={promo}
                      onApply={(code) => {
                        setAppliedPromo(code);
                        toast({
                          title: "Promotion Applied! 🎉",
                          description: `${code} has been applied to your order.`,
                        });
                      }}
                      isApplied={appliedPromo === promo.code}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="dashboard-card sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedCylinder ? (
                  <>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Cylinder</span>
                        <span className="text-sm font-medium">
                          {selectedCylinder.size} {selectedCylinder.brand}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Price</span>
                        <span className="text-sm">₹{selectedCylinder.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Quantity</span>
                        <span className="text-sm">{quantity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Subtotal</span>
                        <span className="text-sm">₹{selectedCylinder.price * quantity}</span>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Delivery Fee</span>
                        <span className="text-sm">₹50</span>
                      </div>
                      {isEmergency && (
                        <div className="flex justify-between">
                          <span className="text-sm text-destructive">Emergency Fee</span>
                          <span className="text-sm text-destructive">₹100</span>
                        </div>
                      )}
                      {getDiscount() > 0 && (
                        <div className="flex justify-between">
                          <span className="text-sm text-success">Discount ({appliedPromo})</span>
                          <span className="text-sm text-success">-₹{getDiscount()}</span>
                        </div>
                      )}
                    </div>

                    <Separator />

                    <div className="flex justify-between font-bold">
                      <span>Total</span>
                      <span>₹{calculateTotal()}</span>
                    </div>

                    <div className="space-y-2 pt-4">
                      <div className="flex items-center gap-2 text-sm text-success">
                        <CheckCircle className="h-4 w-4" />
                        <span>Same day delivery available</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-success">
                        <Shield className="h-4 w-4" />
                        <span>100% authentic products</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-success">
                        <Clock className="h-4 w-4" />
                        <span>Real-time tracking</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        onClick={() => {
                          if (selectedCylinder) {
                            const cartItem = addToCart(selectedCylinder, quantity, isEmergency);
                            toast({
                              title: "Added to Cart! 🛒",
                              description: `${cartItem.quantity}x ${cartItem.size} ${cartItem.brand} added to cart.`,
                            });
                            navigate('/cart');
                          }
                        }}
                        variant="outline"
                        className="flex-1"
                        disabled={!selectedCylinder}
                      >
                        Add to Cart
                      </Button>
                      <Button 
                        onClick={handleSubmit(onSubmit)} 
                        className="flex-1 btn-hero"
                        disabled={!selectedCylinder}
                      >
                        Book Now
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <Fuel className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Select a gas cylinder to see the order summary
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookGas;