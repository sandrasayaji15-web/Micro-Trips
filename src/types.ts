export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
}

export interface TripReview {
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Trip {
  id: string;
  title: string;
  tagline?: string;
  description: string;
  location: string;
  duration: string;
  days: number;
  nights: number;
  price: number;
  currency: string; // "₹" or "$"
  rating: number;
  reviewCount: number;
  image: string;
  carouselImages: string[];
  category: "Weekend" | "Adventure" | "Nature" | "Beach" | "Budget";
  inclusions: string[];
  highlights: {
    title: string;
    description: string;
    icon: string; // e.g., 'leaf', 'droplets', 'compass'
  }[];
  itinerary: ItineraryDay[];
  reviews: TripReview[];
}

export interface Booking {
  id: string;
  tripId: string;
  tripTitle: string;
  tripImage: string;
  tripLocation: string;
  dateFrom: string;
  dateTo: string;
  travelers: number;
  amountPaid: number;
  status: "Upcoming" | "Completed" | "Cancelled";
  bookingCode: string;
}

export type ActiveScreen =
  | "onboarding"
  | "login"
  | "home"
  | "explore"
  | "wishlist"
  | "bookings"
  | "profile"
  | "detail"
  | "confirmed"
  | "deals";
