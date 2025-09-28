import { useState } from 'react';
import { useVendor } from '@/contexts/VendorContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  LayoutDashboard, 
  Package, 
  Calendar, 
  BarChart3, 
  CreditCard, 
  Shield, 
  Gift,
  TrendingUp,
  Users,
  Star,
  Eye,
  Plus,
  Settings
} from 'lucide-react';
import VendorServices from '@/components/vendor/VendorServices';
import VendorBookings from '@/components/vendor/VendorBookings';
import VendorAnalytics from '@/components/vendor/VendorAnalytics';
import VendorPayments from '@/components/vendor/VendorPayments';
import VerificationBadge from '@/components/vendor/VerificationBadge';
import RewardsSystem from '@/components/vendor/RewardsSystem';

const VendorDashboard = () => {
  const { vendor, analytics, bookings, services } = useVendor();
  const [activeTab, setActiveTab] = useState('overview');

  if (!vendor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
          <p className="text-muted-foreground">Please log in to access your vendor dashboard.</p>
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Earnings',
      value: `₹${vendor.totalEarnings.toLocaleString()}`,
      change: analytics?.earnings.trend || 0,
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      title: 'Total Bookings',
      value: vendor.totalBookings.toString(),
      change: analytics?.bookings.trend || 0,
      icon: Calendar,
      color: 'text-blue-600'
    },
    {
      title: 'Active Services',
      value: services.filter(s => s.isActive).length.toString(),
      change: 0,
      icon: Package,
      color: 'text-purple-600'
    },
    {
      title: 'Rating',
      value: vendor.rating.toFixed(1),
      change: 0,
      icon: Star,
      color: 'text-yellow-600'
    }
  ];

  const recentBookings = bookings.slice(0, 5);
  const pendingBookings = bookings.filter(b => b.status === 'pending').length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <LayoutDashboard className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-semibold">Vendor Dashboard</h1>
                <p className="text-sm text-muted-foreground">Welcome back, {vendor.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant={vendor.isVerified ? "default" : "secondary"}>
                {vendor.isVerified ? "Verified" : "Unverified"}
              </Badge>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    {stat.change !== 0 && (
                      <p className={`text-sm ${stat.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {stat.change > 0 ? '+' : ''}{stat.change}% from last month
                      </p>
                    )}
                  </div>
                  <div className={`p-3 rounded-full bg-gray-100`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Dashboard */}
          <div className="lg:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="services">Services</TabsTrigger>
                <TabsTrigger value="bookings">Bookings</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="payments">Payments</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                {/* Recent Bookings */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Recent Bookings</CardTitle>
                        <CardDescription>Your latest customer bookings</CardDescription>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => setActiveTab('bookings')}>
                        View All
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentBookings.map((booking) => (
                        <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                              <Users className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium">{booking.customerName}</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(booking.serviceDate).toLocaleDateString()} at {booking.serviceTime}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant={
                              booking.status === 'confirmed' ? 'default' :
                              booking.status === 'pending' ? 'secondary' :
                              booking.status === 'completed' ? 'outline' : 'destructive'
                            }>
                              {booking.status}
                            </Badge>
                            <p className="text-sm font-medium mt-1">₹{booking.totalAmount}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>Common tasks and shortcuts</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <Button 
                        variant="outline" 
                        className="h-20 flex flex-col items-center justify-center space-y-2"
                        onClick={() => setActiveTab('services')}
                      >
                        <Plus className="h-6 w-6" />
                        <span className="text-sm">Add Service</span>
                      </Button>
                      <Button 
                        variant="outline" 
                        className="h-20 flex flex-col items-center justify-center space-y-2"
                        onClick={() => setActiveTab('bookings')}
                      >
                        <Calendar className="h-6 w-6" />
                        <span className="text-sm">View Bookings</span>
                      </Button>
                      <Button 
                        variant="outline" 
                        className="h-20 flex flex-col items-center justify-center space-y-2"
                        onClick={() => setActiveTab('analytics')}
                      >
                        <BarChart3 className="h-6 w-6" />
                        <span className="text-sm">Analytics</span>
                      </Button>
                      <Button 
                        variant="outline" 
                        className="h-20 flex flex-col items-center justify-center space-y-2"
                        onClick={() => setActiveTab('payments')}
                      >
                        <CreditCard className="h-6 w-6" />
                        <span className="text-sm">Payments</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="services">
                <VendorServices />
              </TabsContent>

              <TabsContent value="bookings">
                <VendorBookings />
              </TabsContent>

              <TabsContent value="analytics">
                <VendorAnalytics />
              </TabsContent>

              <TabsContent value="payments">
                <VendorPayments />
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Verification Badge */}
            <VerificationBadge />

            {/* Rewards System */}
            <RewardsSystem />

            {/* Business Profile */}
            <Card>
              <CardHeader>
              <CardTitle>Business Profile</CardTitle>
              <CardDescription>Your business information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Package className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{vendor.businessName}</p>
                    <p className="text-sm text-muted-foreground capitalize">{vendor.businessType}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Rating:</span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{vendor.rating}</span>
                      <span className="text-muted-foreground">({vendor.totalReviews})</span>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Commission:</span>
                    <span>{vendor.commissionRate}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Joined:</span>
                    <span>{new Date(vendor.joinedDate).toLocaleDateString()}</span>
                  </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Bookings:</span>
                  <span>{bookings.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Unique Customers:</span>
                  <span>{new Set(bookings.map(b => b.customerId)).size}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Reward Points:</span>
                  <span>{vendor.rewards.points}</span>
                </div>
                </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Public Profile
              </Button>
              </CardContent>
            </Card>

            {/* Notifications */}
            {pendingBookings > 0 && (
              <Card className="border-orange-200 bg-orange-50">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <Calendar className="h-4 w-4 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-medium text-orange-800">
                        {pendingBookings} Pending Booking{pendingBookings > 1 ? 's' : ''}
                      </p>
                      <p className="text-sm text-orange-600">
                        Action required
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
