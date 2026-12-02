import { useForm } from "react-hook-form";
import type { PaymentItentResponse } from "../../../backend/src/shared/types";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import type { StripeCardElement } from "@stripe/stripe-js";
import { useSearchContext } from "../context/search/SearchContext";
import { useMutation } from "@tanstack/react-query";
import * as apiClient from "../api-client";

type Props = {
  firstName: string;
  lastName: string;
  email: string;
  stripeIntent: PaymentItentResponse;
  hotelId: string;
};

export type BookingFormData = {
  firstName: string;
  lastName: string;
  email: string;
  hotelId: string;
  adultCount: number;
  childCount: number;
  checkIn: string;
  checkOut: string;
  paymentIntentId: string;
  totalCost: number;
};

const OrderConfirmationForm = ({
  firstName,
  lastName,
  email,
  stripeIntent,
  hotelId,
}: Props) => {
  const stripe = useStripe();
  const elements = useElements();
  const search = useSearchContext();

  const { handleSubmit } = useForm<BookingFormData>({
    defaultValues: {
      firstName: firstName,
      lastName: lastName,
      email: email,
      hotelId: hotelId,
      adultCount: search.adultCount,
      childCount: search.childCount,
      checkIn: search.startDate.toISOString(),
      checkOut: search.endDate.toISOString(),
      totalCost: stripeIntent.totalCost,
      paymentIntentId: stripeIntent.paymentIntentId,
    },
  });

  const { mutate: bookRoom, isPending } = useMutation({
    mutationKey: ["payment-confirmation", stripeIntent.paymentIntentId],
    mutationFn: (formData: BookingFormData) =>
      apiClient.createBooking(formData),
    onSuccess: () => {},
    onError: () => {},
  });

  const onSubmit = async (formData: BookingFormData) => {
    if (!stripe || !elements) {
      return;
    }

    const result = await stripe.confirmCardPayment(stripeIntent.clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement) as StripeCardElement,
      },
    });

    if (result.paymentIntent?.status === "succeeded") {
      bookRoom({ ...formData, paymentIntentId: result.paymentIntent.id });
    }
  };
  return (
    <form
      className="grid grid-cols-1 p-4 shadow-lg bg-white rounded-md"
      onSubmit={handleSubmit(onSubmit)}
    >
      <h4 className="text-2xl font-bold">User Details</h4>
      <div className="grid grid-cols-1 gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 justify-between gap-4">
          <label>
            <p className="text-sm text-slate-500 mb-1">FIRST NAME:</p>
            <input
              type="text"
              disabled
              value={firstName}
              className="w-full rounded-sm bg-slate-200 text-base font-medium p-3 cursor-not-allowed"
            />
          </label>

          <label>
            <p className="text-sm text-slate-500 mb-1">LAST NAME:</p>
            <input
              type="text"
              disabled
              value={lastName}
              className="w-full rounded-sm bg-slate-200 text-base font-medium p-3 cursor-not-allowed"
            />
          </label>
        </div>

        <label>
          <p className="text-sm text-slate-500 mb-1">FIRST NAME:</p>
          <input
            type="text"
            disabled
            value={email}
            className="w-full rounded-sm bg-slate-200 text-base font-medium p-3 cursor-not-allowed"
          />
        </label>

        <div>
          <h3 className="text-2xl font-bold mb-4">Your Price Summary: </h3>

          <div className="bg-blue-200 rounded-lg p-4">
            <h4 className="text-lg font-semibold">
              Total Cost: &#8369;{stripeIntent.totalCost}
            </h4>
            <p className="text-xs">Includes tax and charges.</p>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-semibold">Payment Details</h3>
          <CardElement
            id="payment-element"
            className="p-3 border border-slate-200 rounded-md text-sm"
          />
        </div>

        <div className="flex justify-end">
          <button 
           className=" px-3 py-2 rounded-sm text-white font-medium text-base bg-blue-500 hover:bg-blue-400 active:scale-95 transition-all duration-150 disabled:bg-blue-500/80 disabled:cursor-not-allowed cursor-pointer"
           type="submit"
           disabled={isPending}
          >
            {
              isPending ? "Loading..." : "Confirm Booking"
            }

          </button>
        </div>
      </div>
    </form>
  );
};

export default OrderConfirmationForm;
