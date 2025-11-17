import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import ToastProvider from "./providers/ToastProvider";
import { AuthProvider } from "./contexts/AuthContext";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <AuthProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </AuthProvider>
  </StrictMode>,
);
