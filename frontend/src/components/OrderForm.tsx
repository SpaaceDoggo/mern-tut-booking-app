import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchContext } from "../context/search/SearchContext";
import DatePicker from "react-datepicker";
import { useAppContext } from "../context/AppContext";
import {
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

type Props = {
  price: number;
  loc: string;
};

type FormSearch = {
  startDate: Date;
  endDate: Date;
  adultCount: number;
  childCount: number;
};

function OrderForm({ price, loc }: Props) {
  const search = useSearchContext();
  const appContext = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const { register, watch, handleSubmit } = useForm<FormSearch>({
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
  const minEndDate = new Date(minDate);
  minEndDate.setDate(minDate.getDate() + 1);
  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() + 1);

  const [totalNights, setTotalOfNights] = useState<number>(1);

  const handleSubmitBtn = () => {
    console.log("submitted");
    navigate("/sign-in", {
      state: {
        from: location.pathname,
      },
    });
  };

  // const { mutate } = useMutation({
  //   mutationFn: ({ id, totalNights }: { id: string; totalNights: number }) =>
  //     apiClient.createPaymentIntent(id, totalNights),
  //   onSuccess: () => {
  //     navigate('/order-confirmation', {
  //       state: {
  //         hotelId:id
  //       }
  //     })
  //   },
  // });

  const onSubmit = handleSubmit((data) => {
    console.log("LOCATION:", loc);
    search.setSearch(loc, data.adultCount, data.childCount, startDt, endDt);
    console.log(startDt);
    console.log(endDt);
    navigate("/order-confirmation", {
      state: {
        hotelId: id,
      },
    });
  });

  useEffect(() => {
    if (startDt && endDt) {
      const totalOfNights =
        Math.abs(startDt.getTime() - endDt.getTime()) / (1000 * 60 * 60 * 24);
      setTotalOfNights(totalOfNights);
    }
  }, [totalNights]);

  return (
    <div className="bg-white border border-slate-950 rounded-lg shadow-lg p-4 grid grid-cols-1">
      <p className="font-medium text-xl mb-2">
        &#8369; {price}{" "}
        <span className="font-normal text-base">per night.</span>{" "}
      </p>
      <form className="space-y-3" onSubmit={onSubmit}>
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
            minDate={minEndDate}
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
                min={0}
                type="number"
                {...register("childCount")}
                className="w-full outline-none font-bold"
              />
            </label>
          </div>
        </div>

        {appContext.isLogin ? (
          <button
            type="submit"
            className="w-full p-2 text-white font-bold rounded-sm text-center bg-blue-500 hover:bg-blue-400 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            Book
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmitBtn}
            className="w-full p-2 text-white font-bold rounded-sm text-center bg-blue-500"
          >
            Sign in to book.
          </button>
        )}
      </form>
    </div>
  );
}

export default OrderForm;
