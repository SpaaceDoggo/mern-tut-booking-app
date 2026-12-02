type Props = {
  name: string
  city: string
  country: string
  checkIn: Date
  checkOut: Date
  adultGuest: number
  childGuest:number
  lengthOfStay:number
};

const OrderConfirmationInfo = ({
  name,
  city,
  country,
  adultGuest,
  childGuest,
  checkIn,
  checkOut,
  lengthOfStay
}: Props) => {

  return (
    <div className="p-4 shadow-lg bg-white rounded-md">
      <h4 className="text-2xl font-bold mb-4">Hotel Details</h4>
      <div className="grid grid-cols-1 gap-4 ">
        <div>
          <p className="text-slate-500 text-sm">HOTEL:</p>
          <p className="text-base font-medium capitalize">{name}</p>
        </div>

        <div>
          <p className="text-slate-500 text-sm">LOCATION:</p>
          <p className="text-base font-medium capitalize">
            {city}, {country}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2  gap-4 justify-between">
            <div>
                <p className="text-sm text-slate-500">CHECK IN:</p>
                <p className="font-medium text-base capitalize">{checkIn.toDateString()}</p>
            </div>

            <div>
                <p className="text-sm text-slate-500">CHECK OUT:</p>
                <p className="font-medium text-base capitalize">{checkOut.toDateString()}</p>
            </div>
        </div>
        
        <div>
            <p className="text-sm text-slate-500">NUMBER OF NIGHTS:</p>
            <p className="font-medium text-base capitalize">{lengthOfStay}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2  gap-4 justify-between">
            <div>
                <p className="text-sm text-slate-500">ADULT:</p>
                <p className="text-base font-medium capitalize">{adultGuest}</p>
            </div>

            <div className="">
                <p className="text-sm text-slate-500">CHILD:</p>
                <p className="text-base font-medium capitalize">{childGuest}</p>
            </div>

        </div>

      </div>
    </div>
  );
};

export default OrderConfirmationInfo
