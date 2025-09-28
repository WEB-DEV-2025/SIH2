import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Vendor, Service, Booking, Payment, Analytics, VerificationRequest, Reward } from '@/types/vendor';

interface VendorContextType {
  vendor: Vendor | null;
  services: Service[];
  bookings: Booking[];
  payments: Payment[];
  analytics: Analytics | null;
  verificationRequest: VerificationRequest | null;
  rewards: Reward[];
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (vendorData: Partial<Vendor>) => Promise<boolean>;
  logout: () => void;
  updateVendor: (vendorData: Partial<Vendor>) => Promise<boolean>;
  addService: (service: Omit<Service, 'id' | 'vendorId' | 'createdAt' | 'updatedAt'>) => Promise<boolean>;
  updateService: (serviceId: string, service: Partial<Service>) => Promise<boolean>;
  deleteService: (serviceId: string) => Promise<boolean>;
  updateBookingStatus: (bookingId: string, status: Booking['status']) => Promise<boolean>;
  createBooking: (bookingData: Omit<Booking, 'id' | 'vendorId' | 'createdAt' | 'updatedAt'>) => Promise<boolean>;
  submitVerificationRequest: (documents: VerificationRequest['documents']) => Promise<boolean>;
  redeemReward: (rewardId: string) => Promise<boolean>;
  grantReward: (amount: number, description: string, source?: Reward['source']) => Promise<boolean>;
}

const VendorContext = createContext<VendorContextType | undefined>(undefined);

// Mock data for development
const mockVendor: Vendor = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  phone: '+91 9876543210',
  businessName: 'Munda Craft Collective',
  businessType: 'shop',
  description: 'Traditional handicrafts and metal work by tribal artisans',
  address: {
    street: 'Main Road, Khunti',
    city: 'Khunti',
    state: 'Jharkhand',
    pincode: '835210'
  },
  profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
  isVerified: true,
  verificationStatus: 'approved',
  rating: 4.8,
  totalReviews: 124,
  joinedDate: '2024-01-15',
  isActive: true,
  commissionRate: 5,
  totalEarnings: 125000,
  totalBookings: 89,
  rewards: {
    points: 1250,
    level: 'gold',
    badges: ['top_seller', 'verified_artisan', 'customer_favorite']
  }
};

const mockServices: Service[] = [
  {
    id: '1',
    vendorId: '1',
    name: 'Traditional Dhokra Elephant',
    description: 'Handcrafted bronze metal casting by tribal artisans',
    category: 'handicrafts',
    subcategory: 'metalwork',
    price: 1200,
    originalPrice: 1500,
    currency: 'INR',
    images: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop'],
    availability: {
      isAvailable: true
    },
    location: {
      type: 'fixed',
      address: 'Main Road, Khunti, Jharkhand'
    },
    tags: ['Eco-friendly', 'Fair Trade', 'Handmade'],
    rating: 4.8,
    totalBookings: 45,
    isActive: true,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    vendorId: '1',
    name: 'Tribal Cooking Experience',
    description: 'Learn authentic Santhali recipes with local families',
    category: 'experiences',
    subcategory: 'culinary',
    price: 800,
    currency: 'INR',
    images: ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop'],
    availability: {
      isAvailable: true,
      schedule: {
        monday: { start: '10:00', end: '14:00', isAvailable: true },
        tuesday: { start: '10:00', end: '14:00', isAvailable: true },
        wednesday: { start: '10:00', end: '14:00', isAvailable: true },
        thursday: { start: '10:00', end: '14:00', isAvailable: true },
        friday: { start: '10:00', end: '14:00', isAvailable: true }
      }
    },
    location: {
      type: 'fixed',
      address: 'Cultural Center, Dumka, Jharkhand'
    },
    tags: ['Cultural', 'Food', 'Group Activity'],
    rating: 4.9,
    totalBookings: 32,
    isActive: true,
    createdAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z'
  }
];

const mockBookings: Booking[] = [
  {
    id: '1',
    serviceId: '1',
    vendorId: '1',
    customerId: 'c1',
    customerName: 'Alice Johnson',
    customerEmail: 'alice@example.com',
    customerPhone: '+91 9876543211',
    status: 'confirmed',
    bookingDate: '2024-01-25T10:00:00Z',
    serviceDate: '2024-01-30',
    serviceTime: '14:00',
    quantity: 1,
    totalAmount: 1200,
    paymentStatus: 'paid',
    paymentMethod: 'UPI',
    createdAt: '2024-01-25T10:00:00Z',
    updatedAt: '2024-01-25T10:00:00Z'
  },
  {
    id: '2',
    serviceId: '2',
    vendorId: '1',
    customerId: 'c2',
    customerName: 'Bob Smith',
    customerEmail: 'bob@example.com',
    customerPhone: '+91 9876543212',
    status: 'pending',
    bookingDate: '2024-01-26T15:00:00Z',
    serviceDate: '2024-02-01',
    serviceTime: '11:00',
    quantity: 2,
    totalAmount: 1600,
    paymentStatus: 'pending',
    paymentMethod: 'Card',
    specialRequests: 'Vegetarian options only',
    createdAt: '2024-01-26T15:00:00Z',
    updatedAt: '2024-01-26T15:00:00Z'
  }
];

const mockPayments: Payment[] = [
  {
    id: '1',
    bookingId: '1',
    vendorId: '1',
    amount: 1200,
    commission: 60,
    netAmount: 1140,
    status: 'completed',
    paymentMethod: 'UPI',
    transactionId: 'TXN123456789',
    processedAt: '2024-01-25T10:30:00Z',
    payoutDate: '2024-01-27T00:00:00Z'
  }
];

const mockAnalytics: Analytics = {
  period: 'monthly',
  earnings: {
    total: 125000,
    trend: 15.5,
    breakdown: {
      'handicrafts': 75000,
      'experiences': 50000
    }
  },
  bookings: {
    total: 89,
    trend: 8.2,
    statusBreakdown: {
      pending: 5,
      confirmed: 12,
      completed: 70,
      cancelled: 2
    }
  },
  services: {
    total: 2,
    topPerforming: mockServices,
    categories: {
      'handicrafts': 1,
      'experiences': 1
    }
  },
  customers: {
    total: 67,
    new: 12,
    returning: 55
  }
};

const mockRewards: Reward[] = [
  {
    id: '1',
    vendorId: '1',
    type: 'points',
    amount: 100,
    description: 'Points earned from booking completion',
    source: 'booking',
    sourceId: '1',
    status: 'earned',
    earnedAt: '2024-01-25T10:30:00Z'
  },
  {
    id: '2',
    vendorId: '1',
    type: 'discount',
    amount: 5,
    description: '5% commission discount for next month',
    source: 'milestone',
    status: 'earned',
    earnedAt: '2024-01-20T00:00:00Z',
    expiresAt: '2024-02-20T00:00:00Z'
  }
];

export const VendorProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [verificationRequest, setVerificationRequest] = useState<VerificationRequest | null>(null);
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const { isAuthenticated, role } = useAuth();

  // Load vendor data only for authenticated locals
  useEffect(() => {
    if (isAuthenticated && role === 'local') {
      setVendor(mockVendor);
      const persisted = localStorage.getItem('public_services');
      const base = mockServices;
      setServices(persisted ? JSON.parse(persisted) : base);
      const persistedBookings = localStorage.getItem('vendor_bookings');
      setBookings(persistedBookings ? JSON.parse(persistedBookings) : mockBookings);
      setPayments(mockPayments);
      setAnalytics(mockAnalytics);
      setRewards(mockRewards);
    } else {
      setVendor(null);
      setServices([]);
      setBookings([]);
      setPayments([]);
      setAnalytics(null);
      setRewards([]);
    }
  }, [isAuthenticated, role]);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (email === 'john@example.com' && password === 'password') {
        setVendor(mockVendor);
        setServices(mockServices);
        setBookings(mockBookings);
        setPayments(mockPayments);
        setAnalytics(mockAnalytics);
        setRewards(mockRewards);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (vendorData: Partial<Vendor>): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newVendor: Vendor = {
        id: Date.now().toString(),
        name: vendorData.name || '',
        email: vendorData.email || '',
        phone: vendorData.phone || '',
        businessName: vendorData.businessName || '',
        businessType: vendorData.businessType || 'other',
        description: vendorData.description || '',
        address: vendorData.address || {
          street: '',
          city: '',
          state: '',
          pincode: ''
        },
        isVerified: false,
        verificationStatus: 'pending',
        rating: 0,
        totalReviews: 0,
        joinedDate: new Date().toISOString(),
        isActive: true,
        commissionRate: 5,
        totalEarnings: 0,
        totalBookings: 0,
        rewards: {
          points: 0,
          level: 'bronze',
          badges: []
        }
      };
      
      setVendor(newVendor);
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setVendor(null);
    setServices([]);
    setBookings([]);
    setPayments([]);
    setAnalytics(null);
    setVerificationRequest(null);
    setRewards([]);
  };

  const updateVendor = async (vendorData: Partial<Vendor>): Promise<boolean> => {
    if (!vendor) return false;
    
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setVendor({ ...vendor, ...vendorData });
      return true;
    } catch (error) {
      console.error('Update vendor error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const addService = async (serviceData: Omit<Service, 'id' | 'vendorId' | 'createdAt' | 'updatedAt'>): Promise<boolean> => {
    if (!vendor) return false;
    
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newService: Service = {
        ...serviceData,
        id: Date.now().toString(),
        vendorId: vendor.id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      const next = [...services, newService];
      setServices(next);
      localStorage.setItem('public_services', JSON.stringify(next));
      window.dispatchEvent(new CustomEvent('services:updated'));
      return true;
    } catch (error) {
      console.error('Add service error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const updateService = async (serviceId: string, serviceData: Partial<Service>): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setServices(services.map(service => 
        service.id === serviceId 
          ? { ...service, ...serviceData, updatedAt: new Date().toISOString() }
          : service
      ));
      return true;
    } catch (error) {
      console.error('Update service error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteService = async (serviceId: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setServices(services.filter(service => service.id !== serviceId));
      return true;
    } catch (error) {
      console.error('Delete service error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const updateBookingStatus = async (bookingId: string, status: Booking['status']): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setBookings(bookings.map(booking => 
        booking.id === bookingId 
          ? { ...booking, status, updatedAt: new Date().toISOString() }
          : booking
      ));
      return true;
    } catch (error) {
      console.error('Update booking status error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const createBooking = async (bookingData: Omit<Booking, 'id' | 'vendorId' | 'createdAt' | 'updatedAt'>): Promise<boolean> => {
    if (!vendor) return false;
    
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newBooking: Booking = {
        ...bookingData,
        id: Date.now().toString(),
        vendorId: vendor.id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      const nextBookings = [...bookings, newBooking];
      setBookings(nextBookings);
      localStorage.setItem('vendor_bookings', JSON.stringify(nextBookings));
      window.dispatchEvent(new CustomEvent('bookings:updated'));
      return true;
    } catch (error) {
      console.error('Create booking error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const submitVerificationRequest = async (documents: VerificationRequest['documents']): Promise<boolean> => {
    if (!vendor) return false;
    
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const request: VerificationRequest = {
        id: Date.now().toString(),
        vendorId: vendor.id,
        documents,
        status: 'pending',
        submittedAt: new Date().toISOString()
      };
      
      setVerificationRequest(request);
      return true;
    } catch (error) {
      console.error('Submit verification request error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const redeemReward = async (rewardId: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setRewards(rewards.map(reward => 
        reward.id === rewardId 
          ? { ...reward, status: 'redeemed', redeemedAt: new Date().toISOString() }
          : reward
      ));
      return true;
    } catch (error) {
      console.error('Redeem reward error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const grantReward = async (amount: number, description: string, source: Reward['source'] = 'admin'): Promise<boolean> => {
    if (!vendor) return false;
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      const newReward: Reward = {
        id: Date.now().toString(),
        vendorId: vendor.id,
        type: 'points',
        amount,
        description,
        source,
        status: 'earned',
        earnedAt: new Date().toISOString()
      };
      setRewards([newReward, ...rewards]);
      setVendor({
        ...vendor,
        rewards: { ...vendor.rewards, points: vendor.rewards.points + amount }
      });
      return true;
    } catch (e) {
      console.error('Grant reward error:', e);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const value: VendorContextType = {
    vendor,
    services,
    bookings,
    payments,
    analytics,
    verificationRequest,
    rewards,
    isLoading,
    login,
    register,
    logout,
    updateVendor,
    addService,
    updateService,
    deleteService,
    updateBookingStatus,
    createBooking,
    submitVerificationRequest,
    redeemReward
    , grantReward
  };

  return (
    <VendorContext.Provider value={value}>
      {children}
    </VendorContext.Provider>
  );
};

export const useVendor = () => {
  const context = useContext(VendorContext);
  if (context === undefined) {
    throw new Error('useVendor must be used within a VendorProvider');
  }
  return context;
};
