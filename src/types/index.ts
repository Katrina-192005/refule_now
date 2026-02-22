// Core data models for RefuelNow system

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: 'customer' | 'admin' | 'delivery';
  address?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  id: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface GasCylinder {
  id: string;
  type: 'lpg' | 'commercial' | 'industrial';
  size: '5kg' | '14.2kg' | '19kg' | '35kg' | '47.5kg';
  brand: string;
  price: number;
  availableStock: number;
  description: string;
}

export interface Booking {
  id: string;
  userId: string;
  cylinderId: string;
  cylinderDetails: GasCylinder;
  quantity: number;
  totalAmount: number;
  deliveryAddress: Address;
  scheduledDate: string;
  status: 'pending' | 'confirmed' | 'assigned' | 'out-for-delivery' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  deliveryPersonId?: string;
  estimatedDelivery?: string;
  actualDelivery?: string;
  feedback?: Feedback;
  isEmergency: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Subscription {
  id: string;
  userId: string;
  cylinderId: string;
  frequency: 'monthly' | 'quarterly' | 'biannual';
  quantity: number;
  nextDelivery: string;
  isActive: boolean;
  totalBookings: number;
  createdAt: string;
}

export interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  method: 'card' | 'bank' | 'wallet' | 'cod';
  status: 'pending' | 'success' | 'failed';
  transactionId?: string;
  createdAt: string;
}

export interface DeliveryPerson {
  id: string;
  name: string;
  phone: string;
  email: string;
  licenseNumber: string;
  vehicleDetails: {
    type: string;
    number: string;
  };
  currentLocation?: {
    lat: number;
    lng: number;
  };
  status: 'available' | 'busy' | 'offline';
  ratings: number;
  totalDeliveries: number;
}

export interface Feedback {
  id: string;
  bookingId: string;
  userId: string;
  rating: number;
  comment: string;
  deliveryPersonRating?: number;
  createdAt: string;
}

export interface Complaint {
  id: string;
  userId: string;
  bookingId?: string;
  type: 'delivery' | 'quality' | 'service' | 'billing' | 'other';
  subject: string;
  description: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignedTo?: string;
  resolution?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'booking' | 'delivery' | 'payment' | 'subscription' | 'emergency' | 'promotional';
  title: string;
  message: string;
  isRead: boolean;
  data?: any;
  createdAt: string;
}

export interface AnalyticsData {
  totalBookings: number;
  totalRevenue: number;
  activeCustomers: number;
  completedDeliveries: number;
  averageRating: number;
  topCylinders: Array<{
    cylinder: GasCylinder;
    count: number;
  }>;
  monthlyStats: Array<{
    month: string;
    bookings: number;
    revenue: number;
  }>;
}

export interface PromoCode {
  id: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderAmount: number;
  maxDiscount?: number;
  validFrom: string;
  validUntil: string;
  usageLimit: number;
  usedCount: number;
  isActive: boolean;
}