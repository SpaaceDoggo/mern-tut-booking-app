import { useQuery } from "@tanstack/react-query";
import * as apiClient from "../api-client";
import { useEffect, useState } from "react";
import type { HotelType } from "../../../backend/src/shared/types";
import { Map } from "lucide-react";

type Booked = {
  checkIn: string;
  checkOut: string;
  adultCount: number;
  childCount: number;
  name: string;
  location: string;
  imgUrl: string;
  totalCost: number;
  firstName: string;
  lastName: string;
  userId: string;
  id: string;
};

const MyBookedHotels = () => {

  const [bookings, setBookings] = useState<Booked[]>([]);

  const { data: bookedHotels, isLoading } = useQuery({
    queryKey: ["my-booked-hotels"],
    queryFn: apiClient.getMyBookedHotels,
  });

  useEffect(() => {
    if (!isLoading) {
      const transformData = bookedHotels.map((data: HotelType) => {
        const finalData = data.bookings.map((booked) => {
          const readableCheckIn = new Date(booked.checkIn).toLocaleDateString(
            "en-PH",
            {
              year: "numeric",
              month: "long",
              day: "numeric",
            },
          );

          const readableCheckOut = new Date(booked.checkOut).toLocaleDateString(
            "en-PH",
            {
              year: "numeric",
              month: "long",
              day: "numeric",
            },
          );

          return {
            name: data.name,
            location: data.country + ", " + data.city,
            imgUrl: data.imageUrls[0].url,
            ...booked,
            checkIn: readableCheckIn,
            checkOut: readableCheckOut,
          };
        });

        return finalData;
      });
      const booked = transformData.flat();
      setBookings(booked);
    }
  }, [bookedHotels]);

  if (isLoading) {
    return <>Loading...</>;
  }
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">My Bookings</h1>

      <div className="grid grid-cols-1 -center gap-10">
        {bookings.map((hotel: Booked) => (
          <div className="flex gap-2 px-2  items-center">
            <div className="w-30 h-30 shrink-0">
              <img
                className="w-full h-full object-center object-cover rounded-lg aspect-square"
                src={hotel.imgUrl}
              />
            </div>

            <div className="grid grid-rows-[2fr, 1fr]">
              <div>
                <h3 className="text-lg font-medium line-clamp-1">{hotel.name} asdasd asdasd asdasd </h3>
                <span className="flex items-center gap-1">
                  <Map className="text-gray-700 h-3 w-3" />
                  <p className="text-xs text-gray-700">{hotel.location}</p>
                </span>
              </div>

              <div className="flex flex-col justify-end">
                <span>
                  <p className="text-sm ">Check In:</p>
                  <p className="text-sm font-medium">{hotel.checkIn}</p>
                </span>

                <span>
                  <p className="text-sm ">Check Out:</p>
                  <p className="text-sm font-medium">{hotel.checkOut}</p>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookedHotels;
