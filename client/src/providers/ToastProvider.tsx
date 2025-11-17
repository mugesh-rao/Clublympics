import { ReactNode } from "react";
import { Toaster } from "../components/ui/toaster";

interface ToastProviderProps {
  children: ReactNode;
}

const ToastProvider = ({ children }: ToastProviderProps) => {
  return (
    <>
      {children}
      <Toaster />
    </>
  );
};

export default ToastProvider;

