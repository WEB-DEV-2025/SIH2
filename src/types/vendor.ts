export interface Vendor {
	id: string;
	name: string;
	email: string;
	phone: string;
	businessName: string;
	businessType: 'shop' | 'hotel' | 'service' | 'restaurant' | 'other';
	description: string;
	address: {
		street: string;
		city: string;
		state: string;
		pincode: string;
		coordinates?: {
			lat: number;
			lng: number;
		};
	};
	profileImage?: string;
	coverImage?: string;
	isVerified: boolean;
	verificationStatus: 'pending' | 'approved' | 'rejected';
	rating: number;
	totalReviews: number;
	joinedDate: string;
	isActive: boolean;
	commissionRate: number;
	totalEarnings: number;
	totalBookings: number;
	rewards: {
		points: number;
		level: 'bronze' | 'silver' | 'gold' | 'platinum';
		badges: string[];
	};
}

export interface Service {
	id: string;
	vendorId: string;
	name: string;
	description: string;
	category: string;
	subcategory?: string;
	price: number;
	originalPrice?: number;
	currency: string;
	images: string[];
	availability: {
		isAvailable: boolean;
		schedule?: {
			[key: string]: {
				start: string;
				end: string;
				isAvailable: boolean;
			};
		};
	};
	location: {
		type: 'fixed' | 'mobile';
		address?: string;
		serviceRadius?: number;
	};
	tags: string[];
	rating: number;
	totalBookings: number;
	isActive: boolean;
	createdAt: string;
	updatedAt: string;
}

export interface Booking {
	id: string;
	serviceId: string;
	vendorId: string;
	customerId: string;
	customerName: string;
	customerEmail: string;
	customerPhone: string;
	status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
	bookingDate: string;
	serviceDate: string;
	serviceTime: string;
	duration?: number;
	quantity: number;
	totalAmount: number;
	paymentStatus: 'pending' | 'paid' | 'refunded';
	paymentMethod: string;
	specialRequests?: string;
	location?: {
		address: string;
		coordinates?: {
			lat: number;
			lng: number;
		};
	};
	createdAt: string;
	updatedAt: string;
}

export interface Payment {
	id: string;
	bookingId: string;
	vendorId: string;
	amount: number;
	commission: number;
	netAmount: number;
	status: 'pending' | 'completed' | 'failed' | 'refunded';
	paymentMethod: string;
	transactionId: string;
	processedAt: string;
	payoutDate?: string;
}

export interface Analytics {
	period: 'daily' | 'weekly' | 'monthly' | 'yearly';
	earnings: {
		total: number;
		trend: number;
		breakdown: {
			[key: string]: number;
		};
	};
	bookings: {
		total: number;
		trend: number;
		statusBreakdown: {
			pending: number;
			confirmed: number;
			completed: number;
			cancelled: number;
		};
	};
	services: {
		total: number;
		topPerforming: Service[];
		categories: {
			[key: string]: number;
		};
	};
	customers: {
		total: number;
		new: number;
		returning: number;
	};
}

export interface VerificationRequest {
	id: string;
	vendorId: string;
	documents: {
		businessLicense?: string;
		gstCertificate?: string;
		bankAccount?: string;
		identityProof?: string;
		addressProof?: string;
	};
	status: 'pending' | 'under_review' | 'approved' | 'rejected';
	submittedAt: string;
	reviewedAt?: string;
	reviewedBy?: string;
	comments?: string;
}

export interface Reward {
	id: string;
	vendorId: string;
	type: 'points' | 'discount' | 'badge' | 'bonus';
	amount: number;
	description: string;
	source: 'booking' | 'review' | 'referral' | 'milestone' | 'admin';
	sourceId?: string;
	status: 'earned' | 'redeemed' | 'expired';
	earnedAt: string;
	expiresAt?: string;
	redeemedAt?: string;
}

