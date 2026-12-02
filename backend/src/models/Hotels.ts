import mongoose from "mongoose";
import type { BookingType, HotelType } from "../shared/types.js";

const BookingSchema = new mongoose.Schema<BookingType>({
  userId: {
    type: String,
    required: true,
  },
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  adultCount: {
    type: Number,
    required: true,
  },
  childCount: {
    type: Number,
    required: true,
  },
  checkIn: {
    type: Date,
    required: true,
  },
  checkOut: {
    type: Date,
    required: true,
  },
  totalCost: {
    type: Number,
    required: true,
  },
});

const hotelSchema = new mongoose.Schema<HotelType>({
  userId: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 1,
  },
  adultCount: {
    type: Number,
    required: true,
  },
  childCount: {
    type: Number,
    default: 0,
  },
  facilities: [
    {
      type: String,
      required: true,
    },
  ],
  starRating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  imageUrls: [
    {
      url: String,
      publicId: String,
    },
  ],
  lastUpdated: {
    type: Date,
    required: true,
  },
  bookings: [BookingSchema],
});

const Hotel = mongoose.model("Hotel", hotelSchema);

export default Hotel;
