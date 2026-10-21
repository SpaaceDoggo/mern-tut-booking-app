import { useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchContext } from "../context/search/SearchContext";
import DatePicker from "react-datepicker";
import { useAppContext } from "../context/AppContext";
import { useLocation, useNavigate } from "react-router-dom";

type Props = {
  price: number;
};

type FormSearch = {
  startDate: Date;
  endDate: Date;
  adultCount: number;
  childCount: number;
};

function OrderForm({ price }: Props) {
  const search = useSearchContext();
  const appContext = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    register,
    watch,
  } = useForm<FormSearch>({
    defaultValues: {
      startDate: search.startDate,
      endDate: search.endDate,
      childCount: search.childCount,
      adultCount: search.adultCount,
    },
  });

  const [startDt, setStartDate] = useState<Date>(watch("startDate"));
  const [endDt, setEndDate] = useState<Date>(watch("endDate"));

  const minDate = new Date();
  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() + 1);

  const handleSubmitBtn = () => {
    console.log('submitted')
    navigate('/sign-in', {
      state: {
        from: location.pathname
      }
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 grid grid-cols-1">
      <p className="font-medium text-xl mb-2">&#8369; {price} <span className="font-normal text-base">per night.</span> </p>
      <form className="space-y-3">
        <label className="block ">
          <span className="text-sm text-gray-600 font-medium">Checkin:</span>
          <DatePicker
            selected={startDt}
            onChange={(date: Date | null) => {
              if (date) {
                setStartDate(date);
              }
            }}
            selectsStart
            startDate={startDt}
            endDate={endDt}
            minDate={minDate}
            maxDate={maxDate}
            className="min-w-full p-2 focus:outline-none rounded-md text-lg border border-blue-300"
            wrapperClassName="min-w-full"
          />
        </label>
        <label className="block">
          <span className="text-sm text-gray-600 font-medium">Checkout:</span>
          <DatePicker
            selected={endDt}
            onChange={(date: Date | null) => {
              if (date) {
                setEndDate(date);
              }
            }}
            selectsStart
            startDate={startDt}
            endDate={endDt}
            minDate={minDate}
            maxDate={maxDate}
            className="min-w-full p-2 focus:outline-none bg-white rounded-md text-lg border border-blue-300"
            wrapperClassName="min-w-full"
          />
        </label>
        <div className="mb-6">
          <span className="text-sm text-gray-600 font-medium">Guest:</span>
          <div className="grid grid-cols-2 gap-2 p-2 bg-white rounded-md border border-blue-300">
            <label className="flex items-center outline-none rounded-md gap-2">
              Adults:
              <input
                min={1}
                type="number"
                {...register("adultCount", {
                  required: "At least 1 adult is required",
                })}
                className="w-full outline-none font-bold"
              />
            </label>

            <label className="flex items-center outline-none rounded-md gap-2">
              Children:
              <input
                min={1}
                type="number"
                {...register("childCount", {
                  required: "At least 1 adult is required",
                })}
                className="w-full outline-none font-bold"
              />
            </label>
          </div>
        </div>

        {appContext.isLogin ? (
          <button 
           type="submit"
           className="w-full p-2 text-white font-bold rounded-sm text-center bg-blue-500">
            Book
          </button>
        ) : (
          <button 
           type="button"
           onClick={handleSubmitBtn}
           className="w-full p-2 text-white font-bold rounded-sm text-center bg-blue-500">
            Sign in to book.
          </button>
        )}
      </form>
    </div>
  );
}

export default OrderForm;
