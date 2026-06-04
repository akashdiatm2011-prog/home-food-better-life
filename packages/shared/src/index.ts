export type UserRole = "buyer" | "vendor" | "admin";
export type VendorStatus = "pending" | "approved" | "suspended";
export type FoodStatus = "draft" | "live" | "sold_out" | "expired" | "removed";
export type FulfillmentType = "pickup" | "delivery";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";
export type OrderStatus = "created" | "confirmed" | "ready" | "completed" | "cancelled";
export type CurrencyCode = "INR" | "USD";

export interface AppUser {
  id: string;
  role: UserRole;
  displayName: string;
  phone?: string;
  email?: string;
  photoUrl?: string;
}

export interface Vendor {
  id: string;
  userId: string;
  businessName: string;
  ownerName: string;
  status: VendorStatus;
  address: string;
  city: string;
  ratingAverage: number;
  ratingCount: number;
  pickupAvailable: boolean;
  deliveryAvailable: boolean;
}

export interface FoodItem {
  id: string;
  vendorId: string;
  title: string;
  description: string;
  imageUrls: string[];
  price: number;
  currency: CurrencyCode;
  quantityAvailable: number;
  quantitySold: number;
  preparedDate: string;
  availableFrom: string;
  availableUntil: string;
  foodType: "veg" | "non_veg" | "vegan" | "other";
  labels: string[];
  allergens?: string[];
  qualityNote?: string;
  pickupAvailable: boolean;
  deliveryAvailable: boolean;
  deliveryCharge: number;
  status: FoodStatus;
}

export interface Order {
  id: string;
  buyerId: string;
  vendorId: string;
  foodItemId: string;
  quantity: number;
  fulfillmentType: FulfillmentType;
  deliveryAddress?: string;
  foodSubtotal: number;
  deliveryCharge: number;
  platformCharge: number;
  taxAmount: number;
  totalAmount: number;
  currency: CurrencyCode;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
}

