import { useState } from "react";
import { AppContext, type ToastType } from "./AppContext";
import Toast from "../components/Toast";
import { useQuery } from "@tanstack/react-query";
import * as apiClient from "../api-client";
import { loadStripe } from "@stripe/stripe-js";


export default function AppContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const STRIPE_PUB_KEY = import.meta.env.VITE_STRIPE_PUB_KEY || "";

  const [toast, setToast] = useState<ToastType | undefined>(undefined);
  const [userId, setUserId] = useState<string>("");

  const stripePromise = loadStripe(STRIPE_PUB_KEY);

  function showToast(toastMessage: ToastType) {
    setToast(toastMessage);
  }

  const { isSuccess, isLoading } = useQuery({
    queryKey: ["cookieValidation"],
    queryFn: apiClient.validateCookie,
    retry: false,
  });
 
  return (
    <AppContext.Provider
      value={{
        showToast,
        isLogin: isSuccess,
        isAuthLoading: isLoading,
        userId,
        setUserId,
        stripePromise
      }}
    >
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(undefined)}
        />
      )}
      {children}
    </AppContext.Provider>
  );
}
