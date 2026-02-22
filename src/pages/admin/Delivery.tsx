import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { 
  Truck, 
  Search, 
  Plus, 
  MapPin, 
  Star, 
  Clock, 
  Route, 
  Navigation,
  Phone,
  Mail,
  CheckCircle,
  AlertTriangle,
  User,
  Calendar,
  TrendingUp,
  Award
} from 'lucide-react';

const AdminDelivery = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedPerson, setSelectedPerson] = useState<any>(null);
  const [showAddPerson, setShowAddPerson] = useState(false);

  // Mock data for delivery personnel
  const mockDeliveryPersons = [
    {
      id: '1',
      name: 'Mike Johnson',
      email: 'mike.johnson@refuelnow.com',
      phone: '+1 (555) 123-4567',
      status: 'available',
      currentLocation: { lat: 40.7128, lng: -74.0060, address: 'Downtown NYC' },
      vehicle: { type: 'Van', number: 'RN-001', capacity: '20 cylinders' },
      rating: 4.8,
      totalDeliveries: 342,
      currentOrders: 0,
      todayDeliveries: 8,
      avgDeliveryTime: '28 min',
      completionRate: 98.5,
      joinedDate: '2023-06-15'
    },
    {
      id: '2',
      name: 'Sarah Davis',
      email: 'sarah.davis@refuelnow.com',
      phone: '+1 (555) 987-6543',
      status: 'busy',
      currentLocation: { lat: 40.7589, lng: -73.9851, address: 'Central Park Area' },
      vehicle: { type: 'Truck', number: 'RN-002', capacity: '35 cylinders' },
      rating: 4.9,
      totalDeliveries: 428,
      currentOrders: 3,
      todayDeliveries: 12,
      avgDeliveryTime: '25 min',
      completionRate: 99.2,
      joinedDate: '2023-03-22'
    },
    {
      id: '3',
      name: 'Alex Rodriguez',
      email: 'alex.rodriguez@refuelnow.com',
      phone: '+1 (555) 456-7890',
      status: 'offline',
      currentLocation: { lat: 40.6892, lng: -74.0445, address: 'Brooklyn Heights' },
      vehicle: { type: 'Van', number: 'RN-003', capacity: '18 cylinders' },
      rating: 4.7,
      totalDeliveries: 298,
      currentOrders: 0,
      todayDeliveries: 0,
      avgDeliveryTime: '32 min',
      completionRate: 96.8,
      joinedDate: '2023-08-10'
    }
  ];

  const [deliveryPersons, setDeliveryPersons] = useState<any[]>(mockDeliveryPersons);

  const filteredPersonnel = deliveryPersons.filter(person => {
    const matchesSearch = 
      person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      person.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || person.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'busy': return 'bg-orange-100 text-orange-800';
      case 'offline': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available': return <CheckCircle className="h-4 w-4" />;
      case 'busy': return <Clock className="h-4 w-4" />;
      case 'offline': return <AlertTriangle className="h-4 w-4" />;
      default: return null;
    }
  };

  // Mock route optimization data
  const mockRoutes = [
    { id: '1', driver: 'Mike Johnson', orders: 5, distance: '45 km', eta: '3h 20m', efficiency: 95 },
    { id: '2', driver: 'Sarah Davis', orders: 8, distance: '62 km', eta: '4h 15m', efficiency: 92 },
    { id: '3', driver: 'Alex Rodriguez', orders: 3, distance: '28 km', eta: '2h 10m', efficiency: 98 }
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Delivery Management
          </h1>
          <p className="text-muted-foreground">Manage delivery personnel and optimize routes</p>
        </div>
        <Dialog open={showAddPerson} onOpenChange={setShowAddPerson}>
          <DialogTrigger asChild>
            <Button className="btn-hero">
              <Plus className="h-4 w-4 mr-2" />
              Add Delivery Person
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add Delivery Personnel</DialogTitle>
              <DialogDescription>
                Register a new delivery person to the team.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="John Doe" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@refuelnow.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" placeholder="+1 (555) 123-4567" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="vehicleType">Vehicle Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="van">Van</SelectItem>
                      <SelectItem value="truck">Truck</SelectItem>
                      <SelectItem value="motorcycle">Motorcycle</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vehicleNumber">Vehicle Number</Label>
                  <Input id="vehicleNumber" placeholder="RN-004" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="licenseNumber">License Number</Label>
                <Input id="licenseNumber" placeholder="DL123456789" />
              </div>
            </div>
            <DialogFooter>
              <Button 
                type="button"
                onClick={() => {
                  const name = (document.getElementById('name') as HTMLInputElement)?.value || 'New Person';
                  const email = (document.getElementById('email') as HTMLInputElement)?.value || 'new@refuelnow.com';
                  const phone = (document.getElementById('phone') as HTMLInputElement)?.value || '+1 (555) 000-0000';
                  const newPerson = {
                    id: (deliveryPersons.length + 1).toString(),
                    name,
                    email,
                    phone,
                    status: 'available',
                    currentLocation: { lat: 0, lng: 0, address: 'Warehouse' },
                    vehicle: { type: 'Van', number: 'RN-00' + (deliveryPersons.length + 1), capacity: '20 cylinders' },
                    rating: 5,
                    totalDeliveries: 0,
                    currentOrders: 0,
                    todayDeliveries: 0,
                    avgDeliveryTime: '0 min',
                    completionRate: 0,
                    joinedDate: new Date().toISOString().slice(0,10)
                  };
                  setDeliveryPersons([...deliveryPersons, newPerson]);
                  toast({ title: "Delivery Person Added", description: `${name} has been added.` });
                  setShowAddPerson(false);
                }}
              >
                Add Personnel
              </Button>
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
                <p className="text-sm font-medium text-muted-foreground">Total Personnel</p>
                <p className="text-2xl font-bold">45</p>
              </div>
              <Truck className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Available</p>
                <p className="text-2xl font-bold text-green-600">28</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">On Delivery</p>
                <p className="text-2xl font-bold text-orange-600">15</p>
              </div>
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Rating</p>
                <p className="text-2xl font-bold text-yellow-600">4.8</p>
              </div>
              <Star className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="personnel" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="personnel">Personnel</TabsTrigger>
          <TabsTrigger value="routes">Route Optimization</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="personnel" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search delivery personnel..."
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
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="busy">Busy</SelectItem>
                    <SelectItem value="offline">Offline</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Personnel List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredPersonnel.map((person) => (
              <Card key={person.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${person.name}`} />
                        <AvatarFallback>{person.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold">{person.name}</h3>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusColor(person.status)}>
                            {getStatusIcon(person.status)}
                            <span className="ml-1">{person.status}</span>
                          </Badge>
                          <div className="flex items-center text-yellow-600">
                            <Star className="h-4 w-4 fill-current" />
                            <span className="ml-1 text-sm font-medium">{person.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedPerson(person)}
                    >
                      View Details
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => {
                        if (confirm('Delete this delivery person?')) {
                          setDeliveryPersons(deliveryPersons.filter(p => p.id !== person.id));
                          toast({ title: 'Delivery person deleted' });
                        }
                      }}
                    >
                      Delete
                    </Button>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Vehicle:</span>
                      <span className="font-medium">{person.vehicle.type} - {person.vehicle.number}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Location:</span>
                      <span className="font-medium flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {person.currentLocation.address}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Current Orders:</span>
                      <span className="font-medium">{person.currentOrders}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Today's Deliveries:</span>
                      <span className="font-medium">{person.todayDeliveries}</span>
                    </div>
                    
                    <div className="pt-2">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Completion Rate</span>
                        <span className="font-medium">{person.completionRate}%</span>
                      </div>
                      <Progress value={person.completionRate} className="h-2" />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 mt-4">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => {
                        toast({
                          title: "Calling Delivery Person",
                          description: `Calling ${person.name} at ${person.phone}`,
                        });
                      }}
                    >
                      <Phone className="h-4 w-4 mr-1" />
                      Call
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => {
                        toast({
                          title: "Tracking Active",
                          description: `Now tracking ${person.name}'s location`,
                        });
                      }}
                    >
                      <Route className="h-4 w-4 mr-1" />
                      Track
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => {
                        toast({
                          title: "Assignment Ready",
                          description: `Ready to assign orders to ${person.name}`,
                        });
                      }}
                    >
                      <Navigation className="h-4 w-4 mr-1" />
                      Assign
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="routes" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Route Optimization</CardTitle>
              <CardDescription>
                Optimize delivery routes for maximum efficiency
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRoutes.map((route) => (
                  <div key={route.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Avatar>
                        <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${route.driver}`} />
                        <AvatarFallback>{route.driver.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold">{route.driver}</h3>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>{route.orders} orders</span>
                          <span>{route.distance}</span>
                          <span>ETA: {route.eta}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Efficiency</div>
                        <div className="font-semibold text-green-600">{route.efficiency}%</div>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          toast({
                            title: "Route Optimized",
                            description: `Route for ${route.driver} has been optimized for efficiency.`,
                          });
                        }}
                      >
                        <Route className="h-4 w-4 mr-1" />
                        Optimize
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Deliveries</p>
                    <p className="text-2xl font-bold">2,847</p>
                    <p className="text-xs text-green-600">+12% from last month</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Avg Delivery Time</p>
                    <p className="text-2xl font-bold">28 min</p>
                    <p className="text-xs text-green-600">-3 min from last month</p>
                  </div>
                  <Clock className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Success Rate</p>
                    <p className="text-2xl font-bold">98.2%</p>
                    <p className="text-xs text-green-600">+0.5% from last month</p>
                  </div>
                  <Award className="h-8 w-8 text-yellow-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Customer Rating</p>
                    <p className="text-2xl font-bold">4.8</p>
                    <p className="text-xs text-green-600">+0.1 from last month</p>
                  </div>
                  <Star className="h-8 w-8 text-yellow-600" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Personnel Details Modal */}
      {selectedPerson && (
        <Dialog open={!!selectedPerson} onOpenChange={() => setSelectedPerson(null)}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Personnel Details</DialogTitle>
              <DialogDescription>
                Detailed information and performance metrics
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${selectedPerson.name}`} />
                  <AvatarFallback>{selectedPerson.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-semibold">{selectedPerson.name}</h3>
                  <div className="flex items-center space-x-2">
                    <Badge className={getStatusColor(selectedPerson.status)}>
                      {getStatusIcon(selectedPerson.status)}
                      <span className="ml-1">{selectedPerson.status}</span>
                    </Badge>
                    <div className="flex items-center text-yellow-600">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="ml-1 font-medium">{selectedPerson.rating}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Email</Label>
                  <p className="text-sm text-muted-foreground">{selectedPerson.email}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Phone</Label>
                  <p className="text-sm text-muted-foreground">{selectedPerson.phone}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Vehicle</Label>
                  <p className="text-sm text-muted-foreground">{selectedPerson.vehicle.type} - {selectedPerson.vehicle.number}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Capacity</Label>
                  <p className="text-sm text-muted-foreground">{selectedPerson.vehicle.capacity}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label className="text-sm font-medium">Total Deliveries</Label>
                  <p className="text-2xl font-bold text-primary">{selectedPerson.totalDeliveries}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Avg Delivery Time</Label>
                  <p className="text-2xl font-bold text-blue-600">{selectedPerson.avgDeliveryTime}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Completion Rate</Label>
                  <p className="text-2xl font-bold text-green-600">{selectedPerson.completionRate}%</p>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">Current Location</Label>
                <div className="flex items-center text-sm text-muted-foreground mt-1">
                  <MapPin className="h-4 w-4 mr-1" />
                  {selectedPerson.currentLocation.address}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedPerson(null)}>
                Close
              </Button>
              <Button>Edit Personnel</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default AdminDelivery;