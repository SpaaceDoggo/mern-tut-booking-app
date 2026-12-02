import { useQuery } from "@tanstack/react-query";
import {  useParams } from "react-router-dom";
import * as apiClient from "../api-client";
import {  useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import OrderForm from "../components/OrderForm";

const Hotel = () => {
  const { id } = useParams();

  const { data: hotel } = useQuery({
    queryKey: ["fetchHotel", id],
    queryFn: () => apiClient.detailHotel(id || ""),
    enabled: !!id,
  });

  const [activeImg, setActiveImg] = useState<number>(0);

  const nextBtn = () => {
    if (activeImg + 1 == (hotel?.imageUrls.length || 0)) {
      return setActiveImg(0);
    }

    setActiveImg((prev) => prev + 1);
  };

  const prevBtn = () => {
    if (activeImg == 0) {
      return setActiveImg((hotel?.imageUrls.length || 0 ) - 1);
    }

    setActiveImg((prev) => prev - 1);
  };

  if (!hotel) {
    return <div></div>;
  }

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-2xl font-bold ">{hotel?.name}</h1>

        <div className="flex ">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              className={`h-5 w-5 text-amber-400  ${(hotel?.starRating || 0) > i ? "fill-amber-400" : ""}`}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="text-gray-500 capitalize mb-3">
          {hotel.city}, {hotel?.country}
        </p>

        <div className="flex flex-col items-center gap-4 mb-4">
          <div className="relative inline-block">
            <div className="absolute flex items-center inset-y-0 -left-6">
              
              <span 
               className=" rounded-full p-2 shadow-md bg-blue-400/60"
               onClick={prevBtn}
              >
                <ChevronLeft className="h-8 w-8 font-bold text-white" />
              </span>
            </div>

            <img
              src={hotel.imageUrls[activeImg].url}
              className="object-cover object-center h-80 w-80 rounded-md"
            />

            <div className="absolute inset-y-0 -right-6 flex items-center">
              <span
                className=" rounded-full p-2 shadow-md bg-blue-400/60"
                onClick={nextBtn}
              >
                <ChevronRight className="h-8 w-8 font-bold text-white" />
              </span>
            </div>
          </div>

          <div className="flex gap-1">
            {Array.from({ length: hotel?.imageUrls.length }).map((_, i) => (
              <div
                className={`h-2 w-2  rounded-full ${activeImg == i ? "bg-blue-400" : "bg-gray-400"}`}
              ></div>
            ))}
          </div>
        </div>

        <div className="flex gap-2 flex-wrap mb-7">
            {
              hotel.facilities.map((facility, i ) => 
               <div 
                key={i}
                className={`px-4 py-1 border border-slate-200 font-medium shadow-sm inline-block`}
              >
                {facility}
               </div>
              )
            }
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_350px] gap-10">
            <div>
              <p className="text-lg font-bold mb-2">Description</p>

              <p className="text-base text-gray-500 w-10/12">
                {hotel.description}
                
              </p>
            </div>

            <OrderForm price={hotel.price} loc={hotel.city}/>
        </div>
      </div>
    </div>
  );
};

export default Hotel;
