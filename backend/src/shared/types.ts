export type HotelType = {
  _id: string;
  userId: string;
  name: string;
  city: string;
  country: string;
  description: string;
  type: string;
  adultCount: number;
  childCount: number;
  facilities: string[];
  price: number;
  starRating: number;
  imageUrls: HotelImage[];
  lastUpdated: Date;
  bookings: BookingType[]
};

export type BookingType = {
    _id:string;
    userId:string;
    firstName:string;
    lastName:string;
    email:string;
    adultCount:number;
    childCount:number;
    checkIn:Date;
    checkOut:Date
    totalCost:number
}

export type HotelImage = {
  url: string;
  publicId: string;
};

export type HotelPagination = {
  data: HotelType[];
  pagination: {
    total: number;
    page: number;
    pages: number;
  };
};

export type PaymentItentResponse = {
  paymentIntentId: string;
  clientSecret: string;
  totalCost: number;
};
