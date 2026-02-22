import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { GasCylinder } from '@/types';
import { 
  Package, 
  Plus, 
  Edit, 
  AlertTriangle, 
  CheckCircle, 
  TrendingDown, 
  TrendingUp,
  Search,
  Filter,
  BarChart3,
  Truck,
  Factory,
  X
} from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

const AdminInventory = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCylinder, setSelectedCylinder] = useState<GasCylinder | null>(null);
  const [newProduct, setNewProduct] = useState({
    type: '',
    size: '',
    brand: '',
    price: '',
    stock: '',
    description: '',
    supplier: '',
    location: ''
  });
  const [addedProducts, setAddedProducts] = useState<any[]>([]);

  // Mock inventory data
  const inventory: (GasCylinder & { 
    lowStockThreshold: number; 
    lastRestocked: string; 
    supplier: string;
    location: string;
  })[] = [
    {
      id: '1',
      type: 'lpg',
      size: '14.2kg',
      brand: 'Bharat Gas',
      price: 850,
      availableStock: 25,
      description: 'Standard domestic LPG cylinder for home cooking',
      lowStockThreshold: 10,
      lastRestocked: '2024-01-15',
      supplier: 'Bharat Petroleum',
      location: 'Warehouse A'
    },
    {
      id: '2',
      type: 'lpg',
      size: '5kg',
      brand: 'Indane',
      price: 450,
      availableStock: 8,
      description: 'Compact LPG cylinder ideal for small families',
      lowStockThreshold: 15,
      lastRestocked: '2024-01-10',
      supplier: 'Indian Oil Corporation',
      location: 'Warehouse B'
    },
    {
      id: '3',
      type: 'commercial',
      size: '19kg',
      brand: 'HP Gas',
      price: 1200,
      availableStock: 20,
      description: 'Commercial grade cylinder for restaurants and businesses',
      lowStockThreshold: 12,
      lastRestocked: '2024-01-20',
      supplier: 'Hindustan Petroleum',
      location: 'Warehouse A'
    },
    {
      id: '4',
      type: 'industrial',
      size: '35kg',
      brand: 'Bharat Gas',
      price: 2100,
      availableStock: 5,
      description: 'Heavy-duty industrial cylinder for manufacturing',
      lowStockThreshold: 8,
      lastRestocked: '2024-01-08',
      supplier: 'Bharat Petroleum',
      location: 'Warehouse C'
    },
    {
      id: '5',
      type: 'industrial',
      size: '47.5kg',
      brand: 'Indane',
      price: 2800,
      availableStock: 12,
      description: 'Extra large industrial cylinder for heavy operations',
      lowStockThreshold: 6,
      lastRestocked: '2024-01-18',
      supplier: 'Indian Oil Corporation',
      location: 'Warehouse C'
    }
  ];

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.size.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const lowStockItems = inventory.filter(item => item.availableStock <= item.lowStockThreshold);
  const outOfStockItems = inventory.filter(item => item.availableStock === 0);

  const getTotalValue = () => {
    return inventory.reduce((total, item) => total + (item.price * item.availableStock), 0);
  };

  const getStockStatus = (item: typeof inventory[0]) => {
    if (item.availableStock === 0) return { status: 'out-of-stock', color: 'text-destructive', bg: 'bg-destructive/10' };
    if (item.availableStock <= item.lowStockThreshold) return { status: 'low-stock', color: 'text-warning', bg: 'bg-warning/10' };
    return { status: 'in-stock', color: 'text-success', bg: 'bg-success/10' };
  };

  const getStockPercentage = (item: typeof inventory[0]) => {
    const maxStock = item.lowStockThreshold * 3; // Assume max stock is 3x threshold
    return (item.availableStock / maxStock) * 100;
  };

  const handleAddProduct = () => {
    if (!newProduct.type || !newProduct.size || !newProduct.brand || !newProduct.price || !newProduct.stock) {
      toast({
        title: "Error",
        description: "Please fill all required fields",
        variant: "destructive"
      });
      return;
    }

    const added = {
      id: `${Date.now()}`,
      type: newProduct.type as any,
      size: newProduct.size,
      brand: newProduct.brand,
      price: Number(newProduct.price),
      availableStock: Number(newProduct.stock),
      description: newProduct.description,
      lowStockThreshold: 10,
      lastRestocked: new Date().toISOString().slice(0,10),
      supplier: newProduct.supplier || 'N/A',
      location: newProduct.location || 'Warehouse A'
    };

    setAddedProducts(prev => [...prev, added]);

    toast({
      title: "Product Added",
      description: `${newProduct.size} ${newProduct.brand} has been added to inventory with ${newProduct.stock} units.`,
    });
    
    setNewProduct({
      type: '',
      size: '',
      brand: '',
      price: '',
      stock: '',
      description: '',
      supplier: '',
      location: ''
    });
    setShowAddForm(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Inventory Management</h1>
        <p className="text-muted-foreground">
          Monitor stock levels, manage products, and track inventory movements
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inventory.length}</div>
            <p className="text-xs text-muted-foreground">
              Active products in inventory
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Stock Value</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{getTotalValue().toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Current inventory value
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
            <AlertTriangle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{lowStockItems.length}</div>
            <p className="text-xs text-muted-foreground">
              Need restocking soon
            </p>
          </CardContent>
        </Card>

        <Card className="dashboard-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
            <TrendingDown className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{outOfStockItems.length}</div>
            <p className="text-xs text-muted-foreground">
              Urgent restocking required
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <Alert className="mb-6">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            {lowStockItems.length} item(s) are running low on stock and need restocking: {lowStockItems.map(item => `${item.size} ${item.brand}`).join(', ')}
          </AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="inventory" className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="inventory">Inventory</TabsTrigger>
            <TabsTrigger value="movements">Stock Movements</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>
          <Button onClick={() => setShowAddForm(true)} className="btn-hero">
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </div>

        <TabsContent value="inventory">
          {/* Filters */}
          <Card className="dashboard-card mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search products by brand or size..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filter by type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="lpg">LPG</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                      <SelectItem value="industrial">Industrial</SelectItem>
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

          {/* Inventory Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredInventory.map((item) => {
              const stockStatus = getStockStatus(item);
              const stockPercentage = getStockPercentage(item);
              
              return (
                <Card key={item.id} className="dashboard-card">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{item.size} {item.brand}</CardTitle>
                        <CardDescription className="capitalize">{item.type} Cylinder</CardDescription>
                      </div>
                      <Badge variant={stockStatus.status === 'in-stock' ? 'default' : 'secondary'} 
                             className={stockStatus.bg + ' ' + stockStatus.color}>
                        {stockStatus.status.replace('-', ' ')}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Stock Level</span>
                        <span className="font-medium">{item.availableStock} units</span>
                      </div>
                      <Progress value={stockPercentage} className="h-2" />
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>Low: {item.lowStockThreshold}</span>
                        <span>Current: {item.availableStock}</span>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Price:</span>
                        <span className="font-medium">₹{item.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Value:</span>
                        <span className="font-medium">₹{(item.price * item.availableStock).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Location:</span>
                        <span>{item.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Last Restocked:</span>
                        <span>{new Date(item.lastRestocked).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => setSelectedCylinder(item)}
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1 btn-secondary"
                        onClick={() => {
                          toast({
                            title: "Restock Initiated",
                            description: `Restock request for ${item.size} ${item.brand} has been submitted.`,
                          });
                        }}
                      >
                        <Package className="h-4 w-4 mr-1" />
                        Restock
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            {/* Newly added products */}
            {addedProducts
              .filter((p) => {
                const matchesSearch = p.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                      p.size.toLowerCase().includes(searchTerm.toLowerCase());
                const matchesType = typeFilter === 'all' || p.type === typeFilter;
                return matchesSearch && matchesType;
              })
              .map((item) => {
                const stockStatus = getStockStatus(item);
                const stockPercentage = getStockPercentage(item);
                return (
                  <Card key={item.id} className="dashboard-card">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{item.size} {item.brand}</CardTitle>
                          <CardDescription className="capitalize">{item.type} Cylinder</CardDescription>
                        </div>
                        <Badge variant={stockStatus.status === 'in-stock' ? 'default' : 'secondary'} className={stockStatus.bg + ' ' + stockStatus.color}>
                          {stockStatus.status.replace('-', ' ')}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Stock Level</span>
                          <span className="font-medium">{item.availableStock} units</span>
                        </div>
                        <Progress value={stockPercentage} className="h-2" />
                        <div className="flex justify-between text-xs text-muted-foreground mt-1">
                          <span>Low: {item.lowStockThreshold}</span>
                          <span>Current: {item.availableStock}</span>
                        </div>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Price:</span>
                          <span className="font-medium">₹{item.price}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Value:</span>
                          <span className="font-medium">₹{(item.price * item.availableStock).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Location:</span>
                          <span>{item.location}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Last Restocked:</span>
                          <span>{new Date(item.lastRestocked).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1" onClick={() => setSelectedCylinder(item)}>
                          <Edit className="h-4 w-4 mr-1" /> Edit
                        </Button>
                        <Button size="sm" className="flex-1 btn-secondary" onClick={() => toast({ title: 'Restock Initiated', description: `Restock request for ${item.size} ${item.brand} has been submitted.` })}>
                          <Package className="h-4 w-4 mr-1" /> Restock
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
          </div>
        </TabsContent>

        <TabsContent value="movements">
          <Card className="dashboard-card">
            <CardHeader>
              <CardTitle>Stock Movements</CardTitle>
              <CardDescription>Track inventory changes and movements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { type: 'Restock', product: '14.2kg Bharat Gas', quantity: '+50', date: '2024-01-20', user: 'Admin' },
                  { type: 'Sale', product: '19kg HP Gas', quantity: '-3', date: '2024-01-20', user: 'Customer Order' },
                  { type: 'Adjustment', product: '5kg Indane', quantity: '-2', date: '2024-01-19', user: 'Damage Return' },
                  { type: 'Restock', product: '35kg Bharat Gas', quantity: '+20', date: '2024-01-18', user: 'Admin' }
                ].map((movement, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        movement.type === 'Restock' ? 'bg-success/10 text-success' :
                        movement.type === 'Sale' ? 'bg-primary/10 text-primary' :
                        'bg-warning/10 text-warning'
                      }`}>
                        {movement.type === 'Restock' ? <TrendingUp className="h-4 w-4" /> :
                         movement.type === 'Sale' ? <Truck className="h-4 w-4" /> :
                         <AlertTriangle className="h-4 w-4" />}
                      </div>
                      <div>
                        <p className="font-medium">{movement.type}</p>
                        <p className="text-sm text-muted-foreground">{movement.product}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-medium ${
                        movement.quantity.startsWith('+') ? 'text-success' : 'text-destructive'
                      }`}>
                        {movement.quantity} units
                      </p>
                      <p className="text-xs text-muted-foreground">{movement.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Stock Distribution by Type</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {['lpg', 'commercial', 'industrial'].map((type) => {
                    const typeItems = inventory.filter(item => item.type === type);
                    const totalStock = typeItems.reduce((sum, item) => sum + item.availableStock, 0);
                    const totalValue = typeItems.reduce((sum, item) => sum + (item.price * item.availableStock), 0);
                    
                    return (
                      <div key={type} className="space-y-2">
                        <div className="flex justify-between">
                          <span className="capitalize font-medium">{type}</span>
                          <span>{totalStock} units</span>
                        </div>
                        <Progress value={(totalStock / inventory.reduce((sum, item) => sum + item.availableStock, 0)) * 100} />
                        <p className="text-sm text-muted-foreground">Value: ₹{totalValue.toLocaleString()}</p>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="dashboard-card">
              <CardHeader>
                <CardTitle>Top Products by Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {inventory
                    .sort((a, b) => (b.price * b.availableStock) - (a.price * a.availableStock))
                    .slice(0, 5)
                    .map((item, index) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-medium">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{item.size} {item.brand}</p>
                          <p className="text-sm text-muted-foreground">{item.availableStock} units</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">₹{(item.price * item.availableStock).toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Add Product Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Add New Product</CardTitle>
              <CardDescription>Add a new gas cylinder to the inventory</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="type">Cylinder Type</Label>
                <Select value={newProduct.type} onValueChange={(value) => setNewProduct({...newProduct, type: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lpg">LPG</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="industrial">Industrial</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="size">Size</Label>
                <Input 
                  id="size"
                  placeholder="e.g., 14.2kg" 
                  value={newProduct.size}
                  onChange={(e) => setNewProduct({...newProduct, size: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="brand">Brand</Label>
                <Input 
                  id="brand"
                  placeholder="e.g., Bharat Gas" 
                  value={newProduct.brand}
                  onChange={(e) => setNewProduct({...newProduct, brand: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="price">Price (₹)</Label>
                <Input 
                  id="price"
                  type="number" 
                  placeholder="850" 
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="stock">Initial Stock</Label>
                <Input 
                  id="stock"
                  type="number" 
                  placeholder="25" 
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Select value={newProduct.location} onValueChange={(value) => setNewProduct({...newProduct, location: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select warehouse" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Warehouse A">Warehouse A</SelectItem>
                    <SelectItem value="Warehouse B">Warehouse B</SelectItem>
                    <SelectItem value="Warehouse C">Warehouse C</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="supplier">Supplier</Label>
                <Input 
                  id="supplier"
                  placeholder="e.g., Bharat Petroleum" 
                  value={newProduct.supplier}
                  onChange={(e) => setNewProduct({...newProduct, supplier: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description"
                  placeholder="Product description..." 
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                />
              </div>
              
              <div className="flex gap-2">
                <Button className="flex-1 btn-hero" onClick={handleAddProduct}>Add Product</Button>
                <Button variant="outline" className="flex-1" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AdminInventory;