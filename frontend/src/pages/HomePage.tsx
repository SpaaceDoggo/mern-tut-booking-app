import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import * as apiClient from "../api-client";
import type { HotelType } from "../../../backend/src/shared/types";
import { MapPin } from "lucide-react";

const HomePage = () => {
  const [lastId, setLastId] = useState();
  const [collectedHotels, setCollectedHotels] = useState<HotelType[]>([]);
  const limit = 10;

  const { data: hotel, isFetching } = useQuery({
    queryKey: ["homePage", lastId],
    queryFn: () => apiClient.ifiniteHotels(lastId, limit),
  });

  const onScroll = () => {
    const screenHeight = Math.ceil(window.innerHeight + window.scrollY);
    const bottom = document.documentElement.scrollHeight - 100;

    const isAtBottom = screenHeight >= bottom;

    if (isAtBottom && !isFetching && hotel?.data.length > 0) {
      console.log("bottom");
      const nextCursor = hotel.data.at(-1)._id;

      if (nextCursor !== lastId) {
        setLastId(nextCursor);
      }
    }
  };

  useEffect(() => {
    if (hotel) {
      setCollectedHotels((prev) => {
        const hotelIds = prev.map((hotel) => hotel._id);

        const newHotels = hotel.data.filter(
          (hotel: HotelType) => !hotelIds.includes(hotel._id),
        );

        return [...prev, ...newHotels];
      });
    }
  }, [hotel]);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, [lastId, isFetching, hotel]);

  return (
    <div className="">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {collectedHotels.map((data, i) => (
          <div key={i} className="space-y-2 ">
            <div className="relative overflow-hidden rounded-2xl shadow-md">
              <img
                src={data.imageUrls[0].url}
                className="h-50 w-full object-center object-cover"
              />
              <div className="absolute top-2 left-2 bg-gray-50 shadow-md px-4 py-1 font-medium rounded-full text-xs md:text-sm">
                {data.type}
              </div>
            </div>
            <div className="text-xs md:text-sm">
              <p className="font-medium">{data.name}</p>
              <div className="flex items-center gap-2 text-gray-600">
                <p className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {data.city}
                </p>
                <p>&#x20B1;{data.price} per night.</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
