import { z } from "zod";

// User types for Firebase Auth integration
export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string(),
  role: z.enum(["renter", "host"]),
  avatar: z.string().optional(),
  createdAt: z.string(),
});

export const insertUserSchema = userSchema.omit({ id: true, createdAt: true });

export type User = z.infer<typeof userSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;

// Property types
export const propertySchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  price: z.number(),
  priceType: z.enum(["night", "month"]),
  location: z.object({
    city: z.string(),
    address: z.string(),
    coordinates: z.object({
      lat: z.number(),
      lng: z.number(),
    }).optional(),
  }),
  amenities: z.array(z.string()),
  images: z.array(z.string()),
  hostId: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const insertPropertySchema = propertySchema.omit({ id: true, createdAt: true, updatedAt: true });

export type Property = z.infer<typeof propertySchema>;
export type InsertProperty = z.infer<typeof insertPropertySchema>;

// Booking types
export const bookingSchema = z.object({
  id: z.string(),
  propertyId: z.string(),
  renterId: z.string(),
  hostId: z.string(),
  checkIn: z.string(),
  checkOut: z.string(),
  guests: z.number(),
  totalPrice: z.number(),
  status: z.enum(["pending", "confirmed", "cancelled", "completed"]),
  message: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const insertBookingSchema = bookingSchema.omit({ id: true, createdAt: true, updatedAt: true });

export type Booking = z.infer<typeof bookingSchema>;
export type InsertBooking = z.infer<typeof insertBookingSchema>;

// Available amenities list
export const AMENITIES = [
  "WiFi",
  "Air Conditioning",
  "Parking",
  "Pool",
  "Gym",
  "Kitchen",
  "Laundry",
  "Pet Friendly",
  "Balcony",
  "Garden",
  "Fireplace",
  "Hot Tub",
] as const;
