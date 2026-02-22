import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  MessageSquare, 
  Search, 
  Filter, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  User, 
  Calendar,
  MessageCircle,
  TrendingDown,
  TrendingUp,
  Star,
  Phone,
  Mail
} from 'lucide-react';

const AdminComplaints = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [selectedComplaint, setSelectedComplaint] = useState<any>(null);

  // Mock data for complaints
  const mockComplaints = [
    {
      id: 'CMP-001',
      userId: 'user1',
      customerName: 'John Doe',
      customerEmail: 'john.doe@email.com',
      customerPhone: '+1 (555) 123-4567',
      bookingId: 'ORD-12345',
      type: 'delivery',
      subject: 'Late Delivery - Order #12345',
      description: 'My order was supposed to be delivered by 2 PM but arrived at 6 PM. This caused significant inconvenience as I had to wait the entire day.',
      status: 'open',
      priority: 'high',
      assignedTo: 'Sarah Wilson',
      createdAt: '2024-01-20T10:30:00Z',
      updatedAt: '2024-01-20T10:30:00Z',
      responses: [
        {
          id: 1,
          author: 'System',
          message: 'Complaint received and assigned to delivery team for investigation.',
          timestamp: '2024-01-20T10:35:00Z'
        }
      ]
    },
    {
      id: 'CMP-002',
      userId: 'user2',
      customerName: 'Jane Smith',
      customerEmail: 'jane.smith@email.com',
      customerPhone: '+1 (555) 987-6543',
      type: 'quality',
      subject: 'Damaged Gas Cylinder',
      description: 'The gas cylinder delivered today has a visible dent and I am concerned about safety. Please replace immediately.',
      status: 'in-progress',
      priority: 'urgent',
      assignedTo: 'Mike Johnson',
      createdAt: '2024-01-19T14:15:00Z',
      updatedAt: '2024-01-20T09:20:00Z',
      responses: [
        {
          id: 1,
          author: 'Mike Johnson',
          message: 'We are arranging immediate replacement. Safety is our top priority.',
          timestamp: '2024-01-19T15:00:00Z'
        },
        {
          id: 2,
          author: 'Mike Johnson',
          message: 'Replacement cylinder dispatched. Expected delivery: 2 PM today.',
          timestamp: '2024-01-20T09:20:00Z'
        }
      ]
    },
    {
      id: 'CMP-003',
      userId: 'user3',
      customerName: 'Bob Wilson',
      customerEmail: 'bob.wilson@email.com',
      customerPhone: '+1 (555) 456-7890',
      bookingId: 'ORD-12340',
      type: 'billing',
      subject: 'Incorrect Billing Amount',
      description: 'I was charged $150 for my order but the original quote was $120. Please clarify the additional charges.',
      status: 'resolved',
      priority: 'medium',
      assignedTo: 'Lisa Chen',
      resolution: 'Billing error corrected. Refund of $30 processed to customer account.',
      createdAt: '2024-01-18T11:20:00Z',
      updatedAt: '2024-01-19T16:45:00Z',
      responses: [
        {
          id: 1,
          author: 'Lisa Chen',
          message: 'Investigating the billing discrepancy. Will update shortly.',
          timestamp: '2024-01-18T12:00:00Z'
        },
        {
          id: 2,
          author: 'Lisa Chen',
          message: 'Error identified in tax calculation. Processing refund of $30.',
          timestamp: '2024-01-19T16:45:00Z'
        }
      ]
    }
  ];

  const filteredComplaints = mockComplaints.filter(complaint => {
    const matchesSearch = 
      complaint.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || complaint.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || complaint.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-100 text-red-800';
      case 'in-progress': return 'bg-orange-100 text-orange-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'delivery': return <Clock className="h-4 w-4" />;
      case 'quality': return <AlertTriangle className="h-4 w-4" />;
      case 'billing': return <MessageCircle className="h-4 w-4" />;
      case 'service': return <User className="h-4 w-4" />;
      default: return <MessageSquare className="h-4 w-4" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Complaints Management
          </h1>
          <p className="text-muted-foreground">Track and resolve customer complaints</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Open Complaints</p>
                <p className="text-2xl font-bold text-red-600">12</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                <p className="text-2xl font-bold text-orange-600">8</p>
              </div>
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Resolved Today</p>
                <p className="text-2xl font-bold text-green-600">15</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Resolution Time</p>
                <p className="text-2xl font-bold">4.2h</p>
              </div>
              <TrendingDown className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="complaints" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="complaints">All Complaints</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="complaints" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search complaints by ID, customer, or subject..."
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
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Complaints List */}
          <div className="space-y-4">
            {filteredComplaints.map((complaint) => (
              <Card key={complaint.id} className="hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => setSelectedComplaint(complaint)}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-orange-100">
                        {getTypeIcon(complaint.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="font-semibold">{complaint.subject}</h3>
                          <Badge className={getStatusColor(complaint.status)}>
                            {complaint.status}
                          </Badge>
                          <Badge className={getPriorityColor(complaint.priority)}>
                            {complaint.priority}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                          {complaint.description}
                        </p>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <span className="flex items-center">
                            <User className="h-3 w-3 mr-1" />
                            {complaint.customerName}
                          </span>
                          <span className="flex items-center">
                            <MessageSquare className="h-3 w-3 mr-1" />
                            {complaint.id}
                          </span>
                          <span className="flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {new Date(complaint.createdAt).toLocaleDateString()}
                          </span>
                          {complaint.assignedTo && (
                            <span>Assigned to: {complaint.assignedTo}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        <Phone className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Mail className="h-4 w-4" />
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
                <CardTitle>Complaints by Type</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Delivery Issues</span>
                    <span className="font-semibold">45%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Quality Issues</span>
                    <span className="font-semibold">25%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Billing Issues</span>
                    <span className="font-semibold">20%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Service Issues</span>
                    <span className="font-semibold">10%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Resolution Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm">
                      <span>Average Resolution Time</span>
                      <span className="font-semibold">4.2 hours</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm">
                      <span>First Response Time</span>
                      <span className="font-semibold">23 minutes</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm">
                      <span>Customer Satisfaction</span>
                      <span className="font-semibold flex items-center">
                        4.6 <Star className="h-3 w-3 ml-1 fill-yellow-400 text-yellow-400" />
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Trending Issues</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Late Deliveries</span>
                    <div className="flex items-center text-red-600">
                      <TrendingUp className="h-4 w-4" />
                      <span className="ml-1 text-xs">+15%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Damaged Products</span>
                    <div className="flex items-center text-green-600">
                      <TrendingDown className="h-4 w-4" />
                      <span className="ml-1 text-xs">-8%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Billing Errors</span>
                    <div className="flex items-center text-green-600">
                      <TrendingDown className="h-4 w-4" />
                      <span className="ml-1 text-xs">-12%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Auto-Assignment Rules</CardTitle>
              <CardDescription>Configure automatic complaint assignment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Delivery Complaints</h4>
                    <p className="text-sm text-muted-foreground">Auto-assign to delivery team</p>
                  </div>
                  <Button variant="outline" size="sm">Edit</Button>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Quality Issues</h4>
                    <p className="text-sm text-muted-foreground">Auto-assign to quality assurance</p>
                  </div>
                  <Button variant="outline" size="sm">Edit</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Complaint Details Modal */}
      {selectedComplaint && (
        <Dialog open={!!selectedComplaint} onOpenChange={() => setSelectedComplaint(null)}>
          <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Complaint Details - {selectedComplaint.id}</DialogTitle>
              <DialogDescription>
                View and manage complaint resolution
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              {/* Customer Info */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label className="text-sm font-medium">Customer</Label>
                  <p className="text-sm">{selectedComplaint.customerName}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Email</Label>
                  <p className="text-sm">{selectedComplaint.customerEmail}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Phone</Label>
                  <p className="text-sm">{selectedComplaint.customerPhone}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium">Order ID</Label>
                  <p className="text-sm">{selectedComplaint.bookingId || 'N/A'}</p>
                </div>
              </div>

              {/* Complaint Details */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Badge className={getStatusColor(selectedComplaint.status)}>
                    {selectedComplaint.status}
                  </Badge>
                  <Badge className={getPriorityColor(selectedComplaint.priority)}>
                    {selectedComplaint.priority}
                  </Badge>
                  <Badge variant="outline">
                    {selectedComplaint.type}
                  </Badge>
                </div>

                <div>
                  <Label className="text-sm font-medium">Subject</Label>
                  <p className="text-sm mt-1">{selectedComplaint.subject}</p>
                </div>

                <div>
                  <Label className="text-sm font-medium">Description</Label>
                  <p className="text-sm mt-1 text-muted-foreground">{selectedComplaint.description}</p>
                </div>

                {selectedComplaint.resolution && (
                  <div>
                    <Label className="text-sm font-medium">Resolution</Label>
                    <p className="text-sm mt-1 text-green-700">{selectedComplaint.resolution}</p>
                  </div>
                )}
              </div>

              {/* Response History */}
              <div>
                <Label className="text-sm font-medium">Response History</Label>
                <div className="mt-2 space-y-3 max-h-40 overflow-y-auto">
                  {selectedComplaint.responses.map((response: any) => (
                    <div key={response.id} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium">{response.author}</span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(response.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{response.message}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add Response */}
              <div className="space-y-2">
                <Label htmlFor="response">Add Response</Label>
                <Textarea
                  id="response"
                  placeholder="Type your response here..."
                  className="min-h-[100px]"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2">
                <Select defaultValue={selectedComplaint.status}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue={selectedComplaint.priority}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedComplaint(null)}>
                Close
              </Button>
              <Button>Update & Save Response</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default AdminComplaints;