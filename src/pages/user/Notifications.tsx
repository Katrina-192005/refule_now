import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Bell, Package, CreditCard, Truck, Gift, AlertCircle, CheckCircle, Trash2, Settings } from 'lucide-react';

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'delivery',
      title: 'Order Delivered Successfully',
      message: 'Your order #ORD-001 has been delivered to 123 Main Street. Thank you for choosing RefuelNow!',
      isRead: false,
      createdAt: '2024-01-20T14:30:00Z',
      priority: 'normal'
    },
    {
      id: '2',
      type: 'booking',
      title: 'New Order Confirmed',
      message: 'Your gas cylinder order #ORD-002 has been confirmed and will be delivered on Jan 22, 2024.',
      isRead: false,
      createdAt: '2024-01-20T10:15:00Z',
      priority: 'high'
    },
    {
      id: '3',
      type: 'payment',
      title: 'Payment Successful',
      message: 'Payment of ₹850 for order #ORD-002 has been processed successfully.',
      isRead: true,
      createdAt: '2024-01-20T10:10:00Z',
      priority: 'normal'
    },
    {
      id: '4',
      type: 'subscription',
      title: 'Subscription Reminder',
      message: 'Your monthly LPG delivery is scheduled for tomorrow. Ensure someone is available to receive it.',
      isRead: false,
      createdAt: '2024-01-19T18:00:00Z',
      priority: 'normal'
    },
    {
      id: '5',
      type: 'promotional',
      title: 'Special Offer - 10% Off',
      message: 'Get 10% off on your next order! Use code SAVE10. Valid until Jan 31, 2024.',
      isRead: true,
      createdAt: '2024-01-18T12:00:00Z',
      priority: 'low'
    },
    {
      id: '6',
      type: 'emergency',
      title: 'Emergency Service Available',
      message: 'Need gas urgently? Our emergency delivery service is now available 24/7 in your area.',
      isRead: true,
      createdAt: '2024-01-17T16:30:00Z',
      priority: 'urgent'
    }
  ]);

  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    deliveryUpdates: true,
    promotionalOffers: false,
    subscriptionReminders: true
  });

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'delivery':
        return <Truck className="h-5 w-5 text-primary" />;
      case 'booking':
        return <Package className="h-5 w-5 text-success" />;
      case 'payment':
        return <CreditCard className="h-5 w-5 text-blue-500" />;
      case 'subscription':
        return <Bell className="h-5 w-5 text-warning" />;
      case 'promotional':
        return <Gift className="h-5 w-5 text-purple-500" />;
      case 'emergency':
        return <AlertCircle className="h-5 w-5 text-destructive" />;
      default:
        return <Bell className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'status-emergency';
      case 'high':
        return 'status-pending';
      case 'normal':
        return 'status-confirmed';
      case 'low':
        return 'status-delivered';
      default:
        return 'status-delivered';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, isRead: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
              Notifications
              {unreadCount > 0 && (
                <Badge className="status-pending">{unreadCount}</Badge>
              )}
            </h1>
            <p className="text-muted-foreground">
              Stay updated with your orders and account activities
            </p>
          </div>
          <div className="flex gap-2">
            {unreadCount > 0 && (
              <Button variant="outline" onClick={markAllAsRead}>
                <CheckCircle className="h-4 w-4 mr-2" />
                Mark All Read
              </Button>
            )}
          </div>
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
          <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
          <TabsTrigger value="important">Important</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {notifications.map((notification) => (
            <Card key={notification.id} className={`dashboard-card transition-all ${!notification.isRead ? 'border-primary/50 bg-primary/5' : ''}`}>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold flex items-center gap-2">
                          {notification.title}
                          {!notification.isRead && (
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                          )}
                          <Badge className={getPriorityColor(notification.priority)}>
                            {notification.priority}
                          </Badge>
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {notification.message}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {new Date(notification.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        {!notification.isRead && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => markAsRead(notification.id)}
                          >
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteNotification(notification.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="unread" className="space-y-4">
          {notifications.filter(n => !n.isRead).map((notification) => (
            <Card key={notification.id} className="dashboard-card border-primary/50 bg-primary/5">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold flex items-center gap-2">
                          {notification.title}
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {notification.message}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {new Date(notification.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => markAsRead(notification.id)}
                      >
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="important" className="space-y-4">
          {notifications.filter(n => ['urgent', 'high'].includes(n.priority)).map((notification) => (
            <Card key={notification.id} className="dashboard-card">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold flex items-center gap-2">
                      {notification.title}
                      <Badge className={getPriorityColor(notification.priority)}>
                        {notification.priority}
                      </Badge>
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {notification.message}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {new Date(notification.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="settings">
          <Card className="dashboard-card">
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>
                Manage how you receive notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Email Notifications</h4>
                  <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                </div>
                <Switch
                  checked={settings.emailNotifications}
                  onCheckedChange={(checked) => 
                    setSettings(prev => ({ ...prev, emailNotifications: checked }))
                  }
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">SMS Notifications</h4>
                  <p className="text-sm text-muted-foreground">Receive notifications via SMS</p>
                </div>
                <Switch
                  checked={settings.smsNotifications}
                  onCheckedChange={(checked) => 
                    setSettings(prev => ({ ...prev, smsNotifications: checked }))
                  }
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Delivery Updates</h4>
                  <p className="text-sm text-muted-foreground">Get updates about your deliveries</p>
                </div>
                <Switch
                  checked={settings.deliveryUpdates}
                  onCheckedChange={(checked) => 
                    setSettings(prev => ({ ...prev, deliveryUpdates: checked }))
                  }
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Promotional Offers</h4>
                  <p className="text-sm text-muted-foreground">Receive special offers and discounts</p>
                </div>
                <Switch
                  checked={settings.promotionalOffers}
                  onCheckedChange={(checked) => 
                    setSettings(prev => ({ ...prev, promotionalOffers: checked }))
                  }
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Subscription Reminders</h4>
                  <p className="text-sm text-muted-foreground">Reminders for upcoming deliveries</p>
                </div>
                <Switch
                  checked={settings.subscriptionReminders}
                  onCheckedChange={(checked) => 
                    setSettings(prev => ({ ...prev, subscriptionReminders: checked }))
                  }
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Notifications;