import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2, Plus, Minus, ShoppingCart, MapPin, Calendar, CreditCard, Tag } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Cart = () => {
  const { toast } = useToast();
  const [cartItems, setCartItems] = useState([
    {
      id: '1',
      cylinderId: 'cyl1',
      type: 'lpg',
      size: '14.2kg',
      brand: 'Bharat Gas',
      price: 850,
      quantity: 2,
      deliveryType: 'standard'
    },
    {
      id: '2',
      cylinderId: 'cyl2',
      type: 'commercial',
      size: '19kg',
      brand: 'HP Gas',
      price: 1200,
      quantity: 1,
      deliveryType: 'emergency'
    }
  ]);

  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('123 Main Street, Mumbai, Maharashtra');

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }
    setCartItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    toast({
      title: "Item Removed",
      description: "Item has been removed from your cart.",
    });
  };

  const applyPromoCode = () => {
    // Mock promo codes
    const promoCodes = {
      'SAVE10': { discount: 10, type: 'percentage' },
      'FIRST50': { discount: 50, type: 'fixed' },
      'WELCOME': { discount: 5, type: 'percentage' }
    };

    const promo = promoCodes[promoCode as keyof typeof promoCodes];
    if (promo) {
      setAppliedPromo({ code: promoCode, discount: promo.discount });
      toast({
        title: "Promo Applied!",
        description: `${promoCode} applied successfully.`,
      });
    } else {
      toast({
        title: "Invalid Code",
        description: "The promo code you entered is not valid.",
        variant: "destructive"
      });
    }
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const emergencyFee = item.deliveryType === 'emergency' ? 150 : 0;
      return total + (item.price + emergencyFee) * item.quantity;
    }, 0);
  };

  const calculateDiscount = () => {
    if (!appliedPromo) return 0;
    const subtotal = calculateSubtotal();
    return appliedPromo.code === 'FIRST50' ? appliedPromo.discount : (subtotal * appliedPromo.discount) / 100;
  };

  const deliveryFee = 50;
  const subtotal = calculateSubtotal();
  const discount = calculateDiscount();
  const total = subtotal + deliveryFee - discount;

  const proceedToCheckout = () => {
    if (cartItems.length === 0) {
      toast({
        title: "Cart Empty",
        description: "Add items to your cart before proceeding.",
        variant: "destructive"
      });
      return;
    }
    toast({
      title: "Proceeding to Checkout",
      description: "Redirecting to payment page...",
    });
    // Navigate to checkout
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
          <ShoppingCart className="h-8 w-8" />
          Shopping Cart
          {cartItems.length > 0 && (
            <Badge className="status-pending">{cartItems.length}</Badge>
          )}
        </h1>
        <p className="text-muted-foreground">
          Review your items and proceed to checkout
        </p>
      </div>

      {cartItems.length === 0 ? (
        <Card className="dashboard-card">
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">
                Your cart is empty. Start shopping for gas cylinders!
              </p>
              <Button className="btn-hero" onClick={() => window.location.href = '/book'}>
                Browse Cylinders
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Cart Items ({cartItems.length})</CardTitle>
                <CardDescription>Review and modify your selected items</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                        <ShoppingCart className="h-8 w-8 text-primary" />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="font-semibold flex items-center gap-2">
                          {item.size} {item.brand}
                          {item.deliveryType === 'emergency' && (
                            <Badge variant="destructive" className="text-xs">EMERGENCY</Badge>
                          )}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {item.type.toUpperCase()} Cylinder
                        </p>
                        <p className="text-sm font-medium text-primary">
                          ₹{item.price} {item.deliveryType === 'emergency' && '+ ₹150 emergency fee'}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                          className="w-16 text-center"
                          min="1"
                          max="5"
                        />
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="text-right">
                        <p className="font-semibold">
                          ₹{((item.price + (item.deliveryType === 'emergency' ? 150 : 0)) * item.quantity).toLocaleString()}
                        </p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(item.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Delivery Details */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Delivery Details</CardTitle>
                <CardDescription>Choose your delivery preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4" />
                    Delivery Address
                  </label>
                  <Input
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Enter delivery address"
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium flex items-center gap-2 mb-2">
                    <Calendar className="h-4 w-4" />
                    Preferred Delivery Date
                  </label>
                  <Input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="space-y-4">
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span>₹{deliveryFee}</span>
                  </div>
                  {appliedPromo && (
                    <div className="flex justify-between text-success">
                      <span>Discount ({appliedPromo.code})</span>
                      <span>-₹{discount.toLocaleString()}</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    Promo Code
                  </label>
                  <div className="flex gap-2">
                    <Input
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      placeholder="Enter code"
                      disabled={!!appliedPromo}
                    />
                    <Button
                      variant="outline"
                      onClick={applyPromoCode}
                      disabled={!!appliedPromo || !promoCode}
                    >
                      Apply
                    </Button>
                  </div>
                  {appliedPromo && (
                    <p className="text-sm text-success">
                      ✓ {appliedPromo.code} applied successfully!
                    </p>
                  )}
                </div>

                <Button 
                  className="w-full btn-hero" 
                  onClick={proceedToCheckout}
                  disabled={cartItems.length === 0}
                >
                  <CreditCard className="h-4 w-4 mr-2" />
                  Proceed to Checkout
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Secure checkout with 256-bit SSL encryption
                </p>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full" onClick={() => window.location.href = '/book'}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add More Items
                </Button>
                <Button variant="outline" className="w-full">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Save for Later
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;