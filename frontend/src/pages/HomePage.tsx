import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import * as apiClient from "../api-client";
import type { HotelType } from "../../../backend/src/shared/types";

const HomePage = () => {
  const [lastId, setLastId] = useState();
  const [collectedHotels, setCollectedHotels] = useState<HotelType[]>([]);
  const limit = 10;

  const {
    data: hotel,
    isFetching,
  } = useQuery({
    queryKey: ["homePage", lastId],
    queryFn: () => apiClient.ifiniteHotels(lastId, limit),
  });

  const detectScroll = () => {
    const scrolled = Math.ceil(window.innerHeight + window.scrollY);
    const isAtBottom = scrolled >= document.documentElement.scrollHeight - 100;

    if (isAtBottom && !isFetching && hotel?.data.length > 0) {
      const nextLastId = hotel.data.at(-1)?._id;

      if (nextLastId && nextLastId !== lastId) {
        setLastId(nextLastId);
      }
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", detectScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", detectScroll);
  }, [lastId, isFetching, hotel]);

  useEffect(() => {
    if (hotel) {
      setCollectedHotels((prev) => {
        const existingIds = new Set(prev.map((h) => h._id));

        const newHotels = hotel.data.filter(
          (d: HotelType) => !existingIds.has(d._id),
        );

        return [...prev, ...newHotels];
      });
    }

  }, [hotel]);


  return (
    <div className="">
      <div className="grid grid-cols-2 gap-10">
        {collectedHotels.map((data, i) => (
          <div key={i}>
            <img src={data.imageUrls[0].url} className="h-100 w-100" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
