import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SimpleBarChart, SimpleLineChart, SimplePieChart, FinancialLineChart } from '@/components/charts/SimpleChart';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Package, 
  DollarSign, 
  ShoppingCart,
  Star,
  Clock,
  CheckCircle,
  AlertTriangle,
  Truck,
  BarChart3,
  PieChart,
  Calendar
} from 'lucide-react';

const AdminAnalytics = () => {
  // Mock analytics data
  const revenueData = [
    { name: 'Jan', value: 45000 },
    { name: 'Feb', value: 52000 },
    { name: 'Mar', value: 48000 },
    { name: 'Apr', value: 61000 },
    { name: 'May', value: 55000 },
    { name: 'Jun', value: 67000 },
    { name: 'Jul', value: 58000 },
    { name: 'Aug', value: 72000 },
    { name: 'Sep', value: 65000 },
    { name: 'Oct', value: 78000 },
    { name: 'Nov', value: 82000 },
    { name: 'Dec', value: 89000 }
  ];

  const financialData = [
    { name: 'Jan', revenue: 45000, cost: 30000, profit: 15000 },
    { name: 'Feb', revenue: 52000, cost: 34500, profit: 17500 },
    { name: 'Mar', revenue: 48000, cost: 32000, profit: 16000 },
    { name: 'Apr', revenue: 61000, cost: 38000, profit: 23000 },
    { name: 'May', revenue: 55000, cost: 36000, profit: 19000 },
    { name: 'Jun', revenue: 67000, cost: 41000, profit: 26000 },
    { name: 'Jul', revenue: 58000, cost: 37000, profit: 21000 },
    { name: 'Aug', revenue: 72000, cost: 45500, profit: 26500 },
    { name: 'Sep', revenue: 65000, cost: 42000, profit: 23000 },
    { name: 'Oct', revenue: 78000, cost: 50000, profit: 28000 },
    { name: 'Nov', revenue: 82000, cost: 51500, profit: 30500 },
    { name: 'Dec', revenue: 89000, cost: 56000, profit: 33000 }
  ];

  const orderTrendsData = [
    { name: 'Jan', value: 145 },
    { name: 'Feb', value: 165 },
    { name: 'Mar', value: 132 },
    { name: 'Apr', value: 189 },
    { name: 'May', value: 178 },
    { name: 'Jun', value: 205 },
    { name: 'Jul', value: 192 },
    { name: 'Aug', value: 225 },
    { name: 'Sep', value: 210 },
    { name: 'Oct', value: 245 },
    { name: 'Nov', value: 258 },
    { name: 'Dec', value: 280 }
  ];

  const cylinderTypeData = [
    { name: '14.2kg LPG', value: 45 },
    { name: '19kg Commercial', value: 28 },
    { name: '5kg LPG', value: 15 },
    { name: '35kg Industrial', value: 8 },
    { name: '47.5kg Industrial', value: 4 }
  ];

  const customerSegmentData = [
    { name: 'Residential', value: 65 },
    { name: 'Commercial', value: 25 },
    { name: 'Industrial', value: 10 }
  ];

  const topPerformingProducts = [
    { name: '14.2kg Bharat Gas', orders: 1250, revenue: 1062500, growth: '+12%' },
    { name: '19kg HP Commercial', orders: 890, revenue: 1068000, growth: '+8%' },
    { name: '14.2kg Indane', orders: 1100, revenue: 935000, growth: '+15%' },
    { name: '5kg Indane', orders: 650, revenue: 292500, growth: '+5%' },
    { name: '35kg Industrial', orders: 320, revenue: 672000, growth: '+22%' }
  ];

  const deliveryMetrics = [
    { metric: 'On-Time Delivery', value: '94.5%', change: '+2.1%', trend: 'up' },
    { metric: 'Average Delivery Time', value: '2.3 hrs', change: '-0.4 hrs', trend: 'up' },
    { metric: 'Customer Satisfaction', value: '4.7/5', change: '+0.2', trend: 'up' },
    { metric: 'Delivery Success Rate', value: '98.1%', change: '+1.2%', trend: 'up' }
  ];

  const regionalData = [
    { region: 'Mumbai', orders: 1250, revenue: 1875000, growth: '+15%' },
    { region: 'Delhi', orders: 980, revenue: 1470000, growth: '+12%' },
    { region: 'Bangalore', orders: 750, revenue: 1125000, growth: '+18%' },
    { region: 'Chennai', orders: 620, revenue: 930000, growth: '+8%' },
    { region: 'Pune', orders: 480, revenue: 720000, growth: '+22%' }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Analytics Dashboard</h1>
        <p className="text-muted-foreground">
          Comprehensive insights into business performance and trends
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹7,32,000</div>
            <div className="flex items-center text-xs">
              <TrendingUp className="h-3 w-3 text-success mr-1" />
              <span className="text-success">+15.2%</span>
              <span className="text-muted-foreground ml-1">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,580</div>
            <div className="flex items-center text-xs">
              <TrendingUp className="h-3 w-3 text-success mr-1" />
              <span className="text-success">+8.7%</span>
              <span className="text-muted-foreground ml-1">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,847</div>
            <div className="flex items-center text-xs">
              <TrendingUp className="h-3 w-3 text-success mr-1" />
              <span className="text-success">+12.3%</span>
              <span className="text-muted-foreground ml-1">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹1,284</div>
            <div className="flex items-center text-xs">
              <TrendingUp className="h-3 w-3 text-success mr-1" />
              <span className="text-success">+3.1%</span>
              <span className="text-muted-foreground ml-1">from last month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
          <TabsTrigger value="operations">Operations</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Revenue, Cost & Profit</CardTitle>
                <CardDescription>Monthly financial performance</CardDescription>
              </CardHeader>
              <CardContent>
                <FinancialLineChart data={financialData} />
              </CardContent>
            </Card>

            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Order Volume</CardTitle>
                <CardDescription>Monthly orders over the past year</CardDescription>
              </CardHeader>
              <CardContent>
                <SimpleBarChart data={orderTrendsData} />
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Top Performing Products</CardTitle>
                <CardDescription>Best selling products this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topPerformingProducts.map((product, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-medium">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-muted-foreground">{product.orders} orders</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">₹{product.revenue.toLocaleString()}</p>
                        <div className="flex items-center text-xs">
                          <TrendingUp className="h-3 w-3 text-success mr-1" />
                          <span className="text-success">{product.growth}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Regional Performance</CardTitle>
                <CardDescription>Performance by region this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {regionalData.map((region, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-medium">{region.region}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">₹{region.revenue.toLocaleString()}</span>
                          <Badge variant="secondary" className="text-xs">{region.growth}</Badge>
                        </div>
                      </div>
                      <Progress value={(region.orders / 1250) * 100} className="h-2" />
                      <p className="text-xs text-muted-foreground">{region.orders} orders</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="dashboard-card lg:col-span-2">
              <CardHeader>
                <CardTitle>Revenue Analytics</CardTitle>
                <CardDescription>Detailed revenue breakdown and trends</CardDescription>
              </CardHeader>
              <CardContent>
                <SimpleLineChart data={revenueData} />
              </CardContent>
            </Card>

            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Revenue by Segment</CardTitle>
              </CardHeader>
              <CardContent>
                <SimplePieChart data={customerSegmentData} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Product Distribution</CardTitle>
                <CardDescription>Sales by cylinder type</CardDescription>
              </CardHeader>
              <CardContent>
                <SimplePieChart data={cylinderTypeData} />
              </CardContent>
            </Card>

            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Product Performance</CardTitle>
                <CardDescription>Units sold by product type</CardDescription>
              </CardHeader>
              <CardContent>
                <SimpleBarChart data={cylinderTypeData} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="customers" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Customer Segments</CardTitle>
                <CardDescription>Distribution by customer type</CardDescription>
              </CardHeader>
              <CardContent>
                <SimplePieChart data={customerSegmentData} />
              </CardContent>
            </Card>

            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Customer Growth</CardTitle>
                <CardDescription>New customers acquired monthly</CardDescription>
              </CardHeader>
              <CardContent>
                <SimpleBarChart data={[
                  { name: 'Jan', value: 45 },
                  { name: 'Feb', value: 52 },
                  { name: 'Mar', value: 48 },
                  { name: 'Apr', value: 61 },
                  { name: 'May', value: 55 },
                  { name: 'Jun', value: 67 }
                ]} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="operations" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {deliveryMetrics.map((metric, index) => (
              <Card key={index} className="dashboard-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{metric.metric}</CardTitle>
                  {metric.trend === 'up' ? (
                    <TrendingUp className="h-4 w-4 text-success" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-destructive" />
                  )}
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <div className={`flex items-center text-xs ${
                    metric.trend === 'up' ? 'text-success' : 'text-destructive'
                  }`}>
                    {metric.trend === 'up' ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    )}
                    <span>{metric.change}</span>
                    <span className="text-muted-foreground ml-1">from last month</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="dashboard-card">
            <CardHeader>
              <CardTitle>Delivery Performance Trends</CardTitle>
              <CardDescription>Monthly delivery metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <SimpleLineChart data={[
                { name: 'Jan', value: 92 },
                { name: 'Feb', value: 94 },
                { name: 'Mar', value: 91 },
                { name: 'Apr', value: 95 },
                { name: 'May', value: 93 },
                { name: 'Jun', value: 96 }
              ]} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminAnalytics;