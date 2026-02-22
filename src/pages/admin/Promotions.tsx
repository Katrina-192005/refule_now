import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { 
  Gift, 
  Search, 
  Plus, 
  Edit3, 
  Trash2, 
  Copy, 
  Calendar as CalendarIcon, 
  Percent, 
  DollarSign,
  Users,
  TrendingUp,
  Target,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

import { useToast } from '@/hooks/use-toast';

const AdminPromotions = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedPromo, setSelectedPromo] = useState<any>(null);
  const [showAddPromo, setShowAddPromo] = useState(false);
  const [dateFrom, setDateFrom] = useState<Date>();
  const [dateTo, setDateTo] = useState<Date>();

  // Mock data for promotions
  const mockPromotions = [
    {
      id: 'PROMO-001',
      code: 'WELCOME20',
      description: 'Welcome discount for new customers',
      discountType: 'percentage',
      discountValue: 20,
      minOrderAmount: 50,
      maxDiscount: 25,
      validFrom: '2024-01-01',
      validUntil: '2024-12-31',
      usageLimit: 1000,
      usedCount: 234,
      isActive: true,
      targetAudience: 'new-customers',
      createdAt: '2024-01-01',
      totalSavings: 4680,
      conversionRate: 23.4
    },
    {
      id: 'PROMO-002',
      code: 'BULK50',
      description: 'Bulk order discount - 50% off on orders above $200',
      discountType: 'percentage',
      discountValue: 50,
      minOrderAmount: 200,
      maxDiscount: 100,
      validFrom: '2024-01-15',
      validUntil: '2024-03-15',
      usageLimit: 500,
      usedCount: 87,
      isActive: true,
      targetAudience: 'all-customers',
      createdAt: '2024-01-15',
      totalSavings: 8700,
      conversionRate: 17.4
    },
    {
      id: 'PROMO-003',
      code: 'EXPIRED10',
      description: 'Expired promotional code',
      discountType: 'fixed',
      discountValue: 10,
      minOrderAmount: 30,
      validFrom: '2023-12-01',
      validUntil: '2023-12-31',
      usageLimit: 200,
      usedCount: 145,
      isActive: false,
      targetAudience: 'loyal-customers',
      createdAt: '2023-12-01',
      totalSavings: 1450,
      conversionRate: 72.5
    }
  ];

  const [promotions, setPromotions] = useState<any[]>(mockPromotions);

  const filteredPromotions = promotions.filter(promo => {
    const matchesSearch = 
      promo.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      promo.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || 
      (statusFilter === 'active' && promo.isActive) ||
      (statusFilter === 'inactive' && !promo.isActive) ||
      (statusFilter === 'expired' && new Date(promo.validUntil) < new Date());
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (promo: any) => {
    if (!promo.isActive) return 'bg-gray-100 text-gray-800';
    if (new Date(promo.validUntil) < new Date()) return 'bg-red-100 text-red-800';
    return 'bg-green-100 text-green-800';
  };

  const getStatusText = (promo: any) => {
    if (!promo.isActive) return 'Inactive';
    if (new Date(promo.validUntil) < new Date()) return 'Expired';
    return 'Active';
  };

  const getUsagePercentage = (promo: any) => {
    return Math.round((promo.usedCount / promo.usageLimit) * 100);
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Promotional Management
          </h1>
          <p className="text-muted-foreground">Create and manage promotional offers and discount codes</p>
        </div>
        <Dialog open={showAddPromo} onOpenChange={setShowAddPromo}>
          <DialogTrigger asChild>
            <Button className="btn-hero">
              <Plus className="h-4 w-4 mr-2" />
              Create Promotion
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Promotion</DialogTitle>
              <DialogDescription>
                Set up a new promotional offer for your customers.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="promoCode">Promo Code</Label>
                  <Input id="promoCode" placeholder="SAVE20" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="discountType">Discount Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">Percentage</SelectItem>
                      <SelectItem value="fixed">Fixed Amount</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Describe the promotional offer..." />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="discountValue">Discount Value</Label>
                  <Input id="discountValue" type="number" placeholder="20" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="minOrder">Min Order Amount</Label>
                  <Input id="minOrder" type="number" placeholder="50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxDiscount">Max Discount</Label>
                  <Input id="maxDiscount" type="number" placeholder="100" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Valid From</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !dateFrom && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateFrom ? format(dateFrom, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={dateFrom}
                        onSelect={setDateFrom}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label>Valid Until</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !dateTo && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateTo ? format(dateTo, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={dateTo}
                        onSelect={setDateTo}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="usageLimit">Usage Limit</Label>
                  <Input id="usageLimit" type="number" placeholder="1000" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="targetAudience">Target Audience</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select audience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-customers">All Customers</SelectItem>
                      <SelectItem value="new-customers">New Customers</SelectItem>
                      <SelectItem value="loyal-customers">Loyal Customers</SelectItem>
                      <SelectItem value="premium-customers">Premium Customers</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="isActive" />
                <Label htmlFor="isActive">Activate immediately</Label>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Create Promotion</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Promotions</p>
                <p className="text-2xl font-bold">8</p>
              </div>
              <Gift className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Savings</p>
                <p className="text-2xl font-bold text-green-600">$15,830</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Users Engaged</p>
                <p className="text-2xl font-bold text-blue-600">2,341</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Conversion Rate</p>
                <p className="text-2xl font-bold text-orange-600">24.3%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="promotions" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="promotions">All Promotions</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>

        <TabsContent value="promotions" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search promotions by code or description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="expired">Expired</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Promotions List */}
          <div className="space-y-4">
            {filteredPromotions.map((promo) => (
              <Card key={promo.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-orange-100 to-red-100">
                          <Gift className="h-5 w-5 text-orange-600" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-bold text-lg">{promo.code}</h3>
                            <Badge className={getStatusColor(promo)}>
                              {getStatusText(promo)}
                            </Badge>
                            <Badge variant="outline">
                              {promo.discountType === 'percentage' ? (
                                <><Percent className="h-3 w-3 mr-1" />{promo.discountValue}%</>
                              ) : (
                                <><DollarSign className="h-3 w-3 mr-1" />${promo.discountValue}</>
                              )}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{promo.description}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Usage</p>
                          <p className="font-semibold">{promo.usedCount} / {promo.usageLimit}</p>
                          <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${getUsagePercentage(promo)}%` }}
                            />
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Valid Until</p>
                          <p className="font-semibold flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {new Date(promo.validUntil).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Total Savings</p>
                          <p className="font-semibold text-green-600">${promo.totalSavings}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Conversion</p>
                          <p className="font-semibold text-blue-600">{promo.conversionRate}%</p>
                        </div>
                      </div>

                      <div className="flex items-center text-xs text-muted-foreground">
                        <span>Min order: ${promo.minOrderAmount}</span>
                        {promo.maxDiscount && (
                          <>
                            <span className="mx-2">•</span>
                            <span>Max discount: ${promo.maxDiscount}</span>
                          </>
                        )}
                        <span className="mx-2">•</span>
                        <span>Target: {promo.targetAudience.replace('-', ' ')}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm" onClick={() => {
                        navigator.clipboard?.writeText(promo.code);
                        const clone = { ...promo, id: `${promo.id}-COPY`, code: `${promo.code}-COPY`, createdAt: new Date().toISOString().slice(0,10) };
                        setPromotions([...promotions, clone]);
                        toast({ title: 'Promotion copied to clipboard and duplicated' });
                      }}>
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => {
                        setSelectedPromo(promo);
                        setShowAddPromo(true);
                      }}>
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700" onClick={() => {
                        if (confirm('Delete this promotion?')) {
                          setPromotions(promotions.filter(p => p.id !== promo.id));
                          toast({ title: 'Promotion deleted' });
                        }
                      }}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Codes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">WELCOME20</span>
                    <span className="text-sm text-green-600">234 uses</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">BULK50</span>
                    <span className="text-sm text-green-600">87 uses</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">SAVE15</span>
                    <span className="text-sm text-green-600">156 uses</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">January</span>
                    <span className="text-sm font-semibold">$4,680</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">February</span>
                    <span className="text-sm font-semibold">$5,240</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">March</span>
                    <span className="text-sm font-semibold">$3,910</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customer Segments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">New Customers</span>
                    <span className="text-sm font-semibold">45%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Returning Customers</span>
                    <span className="text-sm font-semibold">35%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Premium Customers</span>
                    <span className="text-sm font-semibold">20%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100">
                    <Users className="h-4 w-4 text-blue-600" />
                  </div>
                  <h3 className="font-semibold">Welcome Discount</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  First-time customer discount to encourage signups
                </p>
                <div className="text-xs text-muted-foreground">
                  20% off • Min $50 • Max $25 discount
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100">
                    <Target className="h-4 w-4 text-green-600" />
                  </div>
                  <h3 className="font-semibold">Bulk Order Discount</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Encourage larger orders with bulk discounts
                </p>
                <div className="text-xs text-muted-foreground">
                  15% off • Min $200 • Unlimited use
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-100">
                    <Gift className="h-4 w-4 text-orange-600" />
                  </div>
                  <h3 className="font-semibold">Holiday Special</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Seasonal promotion for holidays and special events
                </p>
                <div className="text-xs text-muted-foreground">
                  $10 off • Min $75 • Limited time
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminPromotions;