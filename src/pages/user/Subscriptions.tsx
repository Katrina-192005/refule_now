import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar, Plus, Settings, Pause, Play, Trash2, Edit, Bell } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Subscriptions = () => {
  const { toast } = useToast();
  const [subscriptions, setSubscriptions] = useState([
    {
      id: '1',
      cylinderType: '14.2kg LPG',
      brand: 'Bharat Gas',
      frequency: 'Monthly',
      quantity: 1,
      price: 850,
      nextDelivery: '2024-02-15',
      isActive: true,
      totalDeliveries: 12
    },
    {
      id: '2',
      cylinderType: '19kg Commercial',
      brand: 'HP Gas',
      frequency: 'Quarterly',
      quantity: 2,
      price: 1200,
      nextDelivery: '2024-03-10',
      isActive: false,
      totalDeliveries: 4
    }
  ]);
  const [editingSubscription, setEditingSubscription] = useState<any>(null);
  const [notificationSettings, setNotificationSettings] = useState<any>(null);

  const toggleSubscription = (id: string) => {
    setSubscriptions(subs => 
      subs.map(sub => 
        sub.id === id 
          ? { ...sub, isActive: !sub.isActive }
          : sub
      )
    );
    toast({
      title: "Subscription Updated",
      description: "Subscription status has been changed successfully.",
    });
  };

  const handleDelete = (id: string) => {
    setSubscriptions(subs => subs.filter(sub => sub.id !== id));
    toast({
      title: "Subscription Deleted",
      description: "Subscription has been removed successfully.",
    });
  };

  const handleEdit = (subscription: any) => {
    setEditingSubscription(subscription);
  };

  const handleSaveEdit = () => {
    if (editingSubscription) {
      setSubscriptions(subs =>
        subs.map(sub =>
          sub.id === editingSubscription.id ? editingSubscription : sub
        )
      );
      toast({
        title: "Subscription Updated",
        description: "Your changes have been saved successfully.",
      });
      setEditingSubscription(null);
    }
  };

  const handleNotifications = (subscription: any) => {
    setNotificationSettings(subscription);
    toast({
      title: "Notifications Configured",
      description: "You will receive updates about this subscription.",
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Subscription Management</h1>
        <p className="text-muted-foreground">
          Manage your recurring gas delivery subscriptions
        </p>
      </div>

      {/* Add New Subscription */}
      <Card className="dashboard-card mb-8">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Create New Subscription</CardTitle>
              <CardDescription>Set up automatic gas deliveries</CardDescription>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="btn-hero">
                  <Plus className="h-4 w-4 mr-2" />
                  New Subscription
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Create Subscription</DialogTitle>
                  <DialogDescription>
                    Set up automatic gas cylinder deliveries
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="cylinder">Cylinder Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select cylinder" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="lpg-14">14.2kg LPG - Bharat Gas</SelectItem>
                        <SelectItem value="lpg-19">19kg Commercial - HP Gas</SelectItem>
                        <SelectItem value="industrial">47.5kg Industrial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="frequency">Delivery Frequency</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="biannual">Bi-Annual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input type="number" defaultValue="1" min="1" max="5" />
                  </div>
                  <Button className="w-full btn-hero">Create Subscription</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
      </Card>

      {/* Active Subscriptions */}
      <div className="space-y-6">
        {subscriptions.map((sub) => (
          <Card key={sub.id} className="dashboard-card">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold flex items-center gap-2">
                      {sub.cylinderType}
                      <Badge className={sub.isActive ? 'status-delivered' : 'status-cancelled'}>
                        {sub.isActive ? 'Active' : 'Paused'}
                      </Badge>
                    </h3>
                    <p className="text-sm text-muted-foreground">{sub.brand}</p>
                    <p className="text-sm text-muted-foreground">
                      {sub.frequency} delivery • Quantity: {sub.quantity}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">₹{sub.price * sub.quantity}</p>
                  <p className="text-sm text-muted-foreground">per delivery</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-sm font-medium">Next Delivery</p>
                  <p className="text-sm text-muted-foreground">{sub.nextDelivery}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Total Deliveries</p>
                  <p className="text-sm text-muted-foreground">{sub.totalDeliveries} completed</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Status</p>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={sub.isActive}
                      onCheckedChange={() => toggleSubscription(sub.id)}
                    />
                    <span className="text-sm text-muted-foreground">
                      {sub.isActive ? 'Active' : 'Paused'}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleEdit(sub)}>
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleNotifications(sub)}>
                  <Bell className="h-4 w-4 mr-1" />
                  Notifications
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-destructive hover:text-destructive"
                  onClick={() => handleDelete(sub.id)}
                >
                  <Trash2 className="h-4 w-4 mr-1" />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {subscriptions.length === 0 && (
        <Card className="dashboard-card">
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">
                No active subscriptions found. Create your first subscription for automatic deliveries.
              </p>
              <Button className="btn-hero">
                <Plus className="h-4 w-4 mr-2" />
                Create Subscription
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Edit Subscription Dialog */}
      {editingSubscription && (
        <Dialog open={!!editingSubscription} onOpenChange={() => setEditingSubscription(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Edit Subscription</DialogTitle>
              <DialogDescription>
                Update your subscription details
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Cylinder Type</Label>
                <Input 
                  value={editingSubscription.cylinderType} 
                  onChange={(e) => setEditingSubscription({...editingSubscription, cylinderType: e.target.value})}
                />
              </div>
              <div>
                <Label>Brand</Label>
                <Input 
                  value={editingSubscription.brand} 
                  onChange={(e) => setEditingSubscription({...editingSubscription, brand: e.target.value})}
                />
              </div>
              <div>
                <Label>Frequency</Label>
                <Select 
                  value={editingSubscription.frequency}
                  onValueChange={(value) => setEditingSubscription({...editingSubscription, frequency: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Monthly">Monthly</SelectItem>
                    <SelectItem value="Quarterly">Quarterly</SelectItem>
                    <SelectItem value="Bi-Annual">Bi-Annual</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Quantity</Label>
                <Input 
                  type="number" 
                  min="1" 
                  value={editingSubscription.quantity}
                  onChange={(e) => setEditingSubscription({...editingSubscription, quantity: parseInt(e.target.value)})}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditingSubscription(null)}>Cancel</Button>
              <Button onClick={handleSaveEdit}>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Notification Settings Dialog */}
      {notificationSettings && (
        <Dialog open={!!notificationSettings} onOpenChange={() => setNotificationSettings(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Notification Settings</DialogTitle>
              <DialogDescription>
                Manage notifications for {notificationSettings.cylinderType}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="flex items-center justify-between">
                <Label>Delivery Reminders</Label>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label>Order Confirmations</Label>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label>Status Updates</Label>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label>SMS Notifications</Label>
                <Switch />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={() => setNotificationSettings(null)}>Done</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default Subscriptions;