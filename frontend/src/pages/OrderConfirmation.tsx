import { useEffect, useState } from "react";
import { useSearchContext } from "../context/search/SearchContext";
import { useQuery } from "@tanstack/react-query";
import * as apiClient from "../api-client";
import { useLocation, useNavigate } from "react-router-dom";
import OrderConfirmationForm from "../components/OrderConfirmationForm";
import OrderConfirmationInfo from "../components/OrderConfirmationInfo";
import { useAppContext } from "../context/AppContext";
import { Elements } from "@stripe/react-stripe-js";

const OrderConfirmation = () => {
  const search = useSearchContext();
  const appContext = useAppContext();

  const navigate = useNavigate();
  const location = useLocation();

  const hotelId = location.state.hotelId;

  const [lengthOfStay, setLengthOfStay] = useState(0);

  const { data: user, isLoading } = useQuery({
    queryKey: ["getUser"],
    queryFn: apiClient.getUser,
  });

  const { data: hotel, isLoading: hotelLoading } = useQuery({
    queryKey: ["getHotel", hotelId],
    queryFn: () => apiClient.getHotel(hotelId),
    enabled: !!hotelId,
  });

  const { data: stripeIntentData, isLoading: intentLoading } = useQuery({
    queryKey: ["payment-intent", hotelId],
    queryFn: () => apiClient.createPaymentIntent(hotelId, lengthOfStay),
    enabled: !!hotelId && lengthOfStay > 0,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    console.log(stripeIntentData, hotelId);
  }, [stripeIntentData]);

  useEffect(() => {
    if (search.endDate && search.startDate) {
      const nights = Math.ceil(
        Math.abs(search.endDate.getTime() - search.startDate.getTime()) /
          (1000 * 60 * 60 * 24),
      );

      setLengthOfStay(Math.ceil(nights));
    }
  }, [search.startDate, search.endDate]);

  if (isLoading) {
    return <></>;
  }

  if (!user && isLoading) {
    navigate(-1);
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_3fr] items-start  gap-8">
      {!hotelLoading && (
        <OrderConfirmationInfo
          name={hotel.name}
          city={hotel.city}
          country={hotel.country}
          adultGuest={search.adultCount}
          childGuest={search.childCount}
          checkIn={search.startDate}
          checkOut={search.endDate}
          lengthOfStay={lengthOfStay}
        />
      )}

      {user && stripeIntentData && !intentLoading && (
        <Elements
          stripe={appContext.stripePromise}
          options={{
            clientSecret: stripeIntentData.clientSecret,
          }}
        >
          <OrderConfirmationForm
            email={user.email}
            firstName={user.firstName}
            lastName={user.lastName}
            stripeIntent={stripeIntentData}
            hotelId={hotelId}
          />
        </Elements>
      )}
    </div>
  );
};

export default OrderConfirmation;
