# Firebase Data Model

This model is Firebase-first, while keeping the main entities close to what a future PostgreSQL schema would need.

## Collections

### users/{userId}

```ts
{
  id: string;
  role: "buyer" | "vendor" | "admin";
  displayName: string;
  phone?: string;
  email?: string;
  photoUrl?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### vendors/{vendorId}

```ts
{
  userId: string;
  businessName: string;
  ownerName: string;
  status: "pending" | "approved" | "suspended";
  address: string;
  city: string;
  geo: GeoPoint;
  ratingAverage: number;
  ratingCount: number;
  pickupAvailable: boolean;
  deliveryAvailable: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### foodItems/{foodItemId}

```ts
{
  vendorId: string;
  title: string;
  description: string;
  imageUrls: string[];
  price: number;
  currency: "INR" | "USD";
  quantityAvailable: number;
  quantitySold: number;
  preparedDate: string;
  availableFrom: Timestamp;
  availableUntil: Timestamp;
  foodType: "veg" | "non_veg" | "vegan" | "other";
  labels: string[];
  allergens?: string[];
  qualityNote?: string;
  pickupAvailable: boolean;
  deliveryAvailable: boolean;
  deliveryCharge: number;
  status: "draft" | "live" | "sold_out" | "expired" | "removed";
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### orders/{orderId}

```ts
{
  buyerId: string;
  vendorId: string;
  foodItemId: string;
  quantity: number;
  fulfillmentType: "pickup" | "delivery";
  deliveryAddress?: string;
  foodSubtotal: number;
  deliveryCharge: number;
  platformCharge: number;
  taxAmount: number;
  totalAmount: number;
  currency: "INR" | "USD";
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  orderStatus: "created" | "confirmed" | "ready" | "completed" | "cancelled";
  paymentProvider?: "razorpay" | "stripe";
  paymentReference?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### reviews/{reviewId}

```ts
{
  orderId: string;
  buyerId: string;
  vendorId: string;
  foodItemId: string;
  rating: number;
  comment?: string;
  createdAt: Timestamp;
}
```

## Future PostgreSQL Tables

- users
- vendors
- food_items
- orders
- order_items
- payments
- reviews
- delivery_quotes

The same field names should be reused where possible to simplify migration.

