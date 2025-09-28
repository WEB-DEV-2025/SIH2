import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Shield, 
  Users, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search,
  Filter,
  Eye,
  MessageSquare,
  TrendingUp,
  Award,
  Settings
} from 'lucide-react';

// Mock data for admin dashboard
const mockVerificationRequests = [
  {
    id: '1',
    vendorId: 'v1',
    vendorName: 'Munda Craft Collective',
    businessName: 'Munda Craft Collective',
    businessType: 'shop',
    status: 'pending',
    submittedAt: '2024-01-25T10:00:00Z',
    documents: {
      businessLicense: 'uploaded',
      gstCertificate: 'uploaded',
      identityProof: 'uploaded',
      addressProof: 'uploaded'
    }
  },
  {
    id: '2',
    vendorId: 'v2',
    vendorName: 'Jharkhand Silk Weavers',
    businessName: 'Jharkhand Silk Weavers',
    businessType: 'shop',
    status: 'under_review',
    submittedAt: '2024-01-24T15:00:00Z',
    documents: {
      businessLicense: 'uploaded',
      gstCertificate: 'uploaded',
      identityProof: 'uploaded',
      addressProof: 'uploaded'
    }
  }
];

const mockVendors = [
  {
    id: 'v1',
    name: 'Munda Craft Collective',
    email: 'munda@example.com',
    businessType: 'shop',
    isVerified: false,
    rating: 4.8,
    totalBookings: 45,
    joinedDate: '2024-01-15',
    status: 'active'
  },
  {
    id: 'v2',
    name: 'Jharkhand Silk Weavers',
    email: 'silk@example.com',
    businessType: 'shop',
    isVerified: true,
    rating: 4.9,
    totalBookings: 78,
    joinedDate: '2024-01-10',
    status: 'active'
  }
];

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [rewardDialogOpen, setRewardDialogOpen] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState('');
  const [rewardAmount, setRewardAmount] = useState('');
  const [rewardDescription, setRewardDescription] = useState('');

  const handleVerificationAction = (requestId: string, action: 'approve' | 'reject') => {
    setSuccess(`Verification request ${action}d successfully`);
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleGrantReward = () => {
    if (!selectedVendor || !rewardAmount || !rewardDescription) {
      setError('Please fill in all fields');
      return;
    }

    // In a real app, this would call an API to grant rewards
    setSuccess(`Successfully granted ${rewardAmount} points to ${mockVendors.find(v => v.id === selectedVendor)?.name}`);
    setRewardDialogOpen(false);
    setSelectedVendor('');
    setRewardAmount('');
    setRewardDescription('');
    setTimeout(() => setSuccess(''), 3000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'under_review':
        return <Eye className="h-4 w-4 text-blue-500" />;
      case 'approved':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'under_review':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredVerificationRequests = mockVerificationRequests.filter(request => {
    const matchesSearch = request.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.businessName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = [
    {
      title: 'Total Vendors',
      value: mockVendors.length,
      change: '+5 this week',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'Verified Vendors',
      value: mockVendors.filter(v => v.isVerified).length,
      change: '75% verified',
      icon: Shield,
      color: 'text-green-600'
    },
    {
      title: 'Pending Verifications',
      value: mockVerificationRequests.filter(r => r.status === 'pending').length,
      change: '2 new today',
      icon: Clock,
      color: 'text-yellow-600'
    },
    {
      title: 'Total Bookings',
      value: mockVendors.reduce((sum, v) => sum + v.totalBookings, 0),
      change: '+12% this month',
      icon: TrendingUp,
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Settings className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-semibold">Admin Dashboard</h1>
                <p className="text-sm text-muted-foreground">Manage vendors and platform operations</p>
              </div>
            </div>
            <Badge variant="outline">Admin</Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground mt-1">{stat.change}</p>
                  </div>
                  <div className="p-3 rounded-full bg-gray-100">
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="verifications">Verifications</TabsTrigger>
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Recent Verification Requests */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Verification Requests</CardTitle>
                <CardDescription>Latest vendor verification applications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockVerificationRequests.slice(0, 3).map((request) => (
                    <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        {getStatusIcon(request.status)}
                        <div>
                          <p className="font-medium">{request.vendorName}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(request.submittedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(request.status)}>
                          {request.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          Review
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Vendors */}
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Vendors</CardTitle>
                <CardDescription>Vendors with highest ratings and bookings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockVendors
                    .sort((a, b) => b.totalBookings - a.totalBookings)
                    .slice(0, 3)
                    .map((vendor) => (
                      <div key={vendor.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <Users className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{vendor.name}</p>
                            <p className="text-sm text-muted-foreground capitalize">{vendor.businessType}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-1 mb-1">
                            <span className="text-sm font-medium">{vendor.rating}</span>
                            <span className="text-sm text-muted-foreground">({vendor.totalBookings} bookings)</span>
                          </div>
                          <Badge variant={vendor.isVerified ? "default" : "secondary"}>
                            {vendor.isVerified ? "Verified" : "Unverified"}
                          </Badge>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="verifications" className="space-y-6">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search verification requests..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Alerts */}
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            
            {success && (
              <Alert>
                <AlertDescription>{success}</AlertDescription>
              </Alert>
            )}

            {/* Verification Requests */}
            <div className="space-y-4">
              {filteredVerificationRequests.map((request) => (
                <Card key={request.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-4">
                          {getStatusIcon(request.status)}
                          <div>
                            <h3 className="font-semibold text-lg">{request.vendorName}</h3>
                            <p className="text-sm text-muted-foreground">
                              Business: {request.businessName} • {request.businessType}
                            </p>
                          </div>
                          <Badge className={getStatusColor(request.status)}>
                            {request.status.replace('_', ' ').toUpperCase()}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Business License</p>
                            <p className="text-sm">{request.documents.businessLicense}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">GST Certificate</p>
                            <p className="text-sm">{request.documents.gstCertificate}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Identity Proof</p>
                            <p className="text-sm">{request.documents.identityProof}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-muted-foreground">Address Proof</p>
                            <p className="text-sm">{request.documents.addressProof}</p>
                          </div>
                        </div>

                        <div className="text-sm text-muted-foreground">
                          Submitted: {new Date(request.submittedAt).toLocaleDateString()}
                        </div>
                      </div>

                      <div className="flex flex-col space-y-2 ml-4">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View Documents
                        </Button>
                        {request.status === 'pending' && (
                          <>
                            <Button 
                              size="sm"
                              onClick={() => handleVerificationAction(request.id, 'approve')}
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                            <Button 
                              variant="destructive" 
                              size="sm"
                              onClick={() => handleVerificationAction(request.id, 'reject')}
                            >
                              <XCircle className="h-4 w-4 mr-1" />
                              Reject
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="vendors" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>All Vendors</CardTitle>
                <CardDescription>Manage vendor accounts and status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockVendors.map((vendor) => (
                    <div key={vendor.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <Users className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{vendor.name}</p>
                          <p className="text-sm text-muted-foreground">{vendor.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm font-medium">{vendor.rating} ⭐</p>
                          <p className="text-sm text-muted-foreground">{vendor.totalBookings} bookings</p>
                        </div>
                        <Badge variant={vendor.isVerified ? "default" : "secondary"}>
                          {vendor.isVerified ? "Verified" : "Unverified"}
                        </Badge>
                        <Dialog open={rewardDialogOpen} onOpenChange={setRewardDialogOpen}>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setSelectedVendor(vendor.id)}
                            >
                              <Award className="h-4 w-4 mr-2" />
                              Grant Reward
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Grant Reward to {vendor.name}</DialogTitle>
                              <DialogDescription>
                                Award bonus points to this vendor for exceptional performance.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <Label htmlFor="amount">Reward Amount (Points)</Label>
                                <Input
                                  id="amount"
                                  type="number"
                                  value={rewardAmount}
                                  onChange={(e) => setRewardAmount(e.target.value)}
                                  placeholder="Enter points to award"
                                />
                              </div>
                              <div>
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                  id="description"
                                  value={rewardDescription}
                                  onChange={(e) => setRewardDescription(e.target.value)}
                                  placeholder="Reason for awarding these points"
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <Button variant="outline" onClick={() => setRewardDialogOpen(false)}>
                                Cancel
                              </Button>
                              <Button onClick={handleGrantReward}>
                                Grant Reward
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                        <Button variant="outline" size="sm">
                          <Settings className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rewards" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Rewards Management</CardTitle>
                <CardDescription>Manage vendor rewards and incentives</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h3 className="font-semibold mb-2">Commission Discounts</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Manage commission discount rewards for vendors
                    </p>
                    <Button variant="outline" size="sm">
                      <Award className="h-4 w-4 mr-2" />
                      Manage
                    </Button>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h3 className="font-semibold mb-2">Featured Listings</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Control featured listing rewards
                    </p>
                    <Button variant="outline" size="sm">
                      <Award className="h-4 w-4 mr-2" />
                      Manage
                    </Button>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h3 className="font-semibold mb-2">Bonus Points</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Award bonus points to vendors for exceptional performance
                    </p>
                    <Dialog open={rewardDialogOpen} onOpenChange={setRewardDialogOpen}>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Award className="h-4 w-4 mr-2" />
                          Award Points
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Grant Reward Points</DialogTitle>
                          <DialogDescription>
                            Award bonus points to a vendor for exceptional performance.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="vendor-select">Select Vendor</Label>
                            <Select value={selectedVendor} onValueChange={setSelectedVendor}>
                              <SelectTrigger>
                                <SelectValue placeholder="Choose a vendor" />
                              </SelectTrigger>
                              <SelectContent>
                                {mockVendors.map((vendor) => (
                                  <SelectItem key={vendor.id} value={vendor.id}>
                                    {vendor.name} ({vendor.businessType})
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label htmlFor="amount">Reward Amount (Points)</Label>
                            <Input
                              id="amount"
                              type="number"
                              value={rewardAmount}
                              onChange={(e) => setRewardAmount(e.target.value)}
                              placeholder="Enter points to award"
                            />
                          </div>
                          <div>
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                              id="description"
                              value={rewardDescription}
                              onChange={(e) => setRewardDescription(e.target.value)}
                              placeholder="Reason for awarding these points"
                            />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button variant="outline" onClick={() => setRewardDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button onClick={handleGrantReward}>
                            Grant Reward
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
