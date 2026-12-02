import type React from "react";
import { SearchContext } from "./SearchContext";
import { useState } from "react";

type Props = {
  children: React.ReactNode;
};
const SearchContextProvider = ({ children }: Props) => {
  const date = new Date();

  const [adultCount, setAdultCount] = useState<number>(() =>
    parseInt(sessionStorage.getItem("adultCount") || "1"),
  );
  const [childCount, setChildCount] = useState<number>(() =>
    parseInt(sessionStorage.getItem("childCount") || "0"),
  );
  const [location, setLocation] = useState<string>(
    () => sessionStorage.getItem("location") || "",
  );
  const [startDate, setStartDate] = useState<Date>(
    () => new Date(sessionStorage.getItem("startDate") || date),
  );
  const [endDate, setEndDate] = useState<Date>(
    new Date(sessionStorage.getItem("endDate") || date.setDate(date.getDate() + 1)),
  );

  const setSearch = (
    location: string,
    adultCount: number,
    childCount: number,
    startDate: Date,
    endDate: Date,
  ) => {
    setAdultCount(adultCount);
    setChildCount(childCount);
    setStartDate(startDate);
    setEndDate(endDate);
    setLocation(location);

    sessionStorage.setItem('adultCount', adultCount.toString());
    sessionStorage.setItem('childCount', childCount.toString());
    sessionStorage.setItem("startDate", startDate.toISOString());
    sessionStorage.setItem('endDate', endDate.toISOString());
    sessionStorage.setItem('location', location);
  };

  return (
    <SearchContext.Provider
      value={{
        adultCount: adultCount,
        childCount: childCount,
        endDate: endDate,
        startDate: startDate,
        location: location,
        setSearch: setSearch,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};

export default SearchContextProvider;
