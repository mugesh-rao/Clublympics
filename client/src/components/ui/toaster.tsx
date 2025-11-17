import { ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CheckCircle, XCircle, AlertTriangle, Info } from "lucide-react";

type ToastVariant = "success" | "error" | "warning" | "info";

export interface Toast {
  id: string;
  title?: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
}

const variantStyles: Record<ToastVariant, { icon: ReactNode; container: string; iconColor: string }> = {
  success: {
    icon: <CheckCircle className="w-5 h-5" />,
    container: "bg-green-900/90 border border-green-400 text-green-100",
    iconColor: "text-green-300",
  },
  error: {
    icon: <XCircle className="w-5 h-5" />,
    container: "bg-red-900/90 border border-red-400 text-red-100",
    iconColor: "text-red-300",
  },
  warning: {
    icon: <AlertTriangle className="w-5 h-5" />,
    container: "bg-yellow-900/90 border border-yellow-400 text-yellow-100",
    iconColor: "text-yellow-300",
  },
  info: {
    icon: <Info className="w-5 h-5" />,
    container: "bg-blue-900/90 border border-blue-400 text-blue-100",
    iconColor: "text-blue-300",
  },
};

interface ToastContainerProps {
  toasts: Toast[];
  onRemove: (id: string) => void;
}

export const ToastContainer = ({ toasts, onRemove }: ToastContainerProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 pointer-events-none flex flex-col gap-3 items-center px-4 py-6 sm:items-end sm:justify-start sm:p-6 z-[1000]">
      {toasts.map((toast) => {
        const variant = toast.variant ?? "info";
        const styles = variantStyles[variant];

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto w-full max-w-sm rounded-3xl px-5 py-4 shadow-lg backdrop-blur-sm ${styles.container} animate-slide-up`}
          >
            <div className="flex items-start gap-3">
              <div className={`mt-0.5 ${styles.iconColor}`}>{styles.icon}</div>
              <div className="flex-1 space-y-1">
                {toast.title && <p className="text-sm font-semibold leading-tight">{toast.title}</p>}
                {toast.description && <p className="text-sm leading-snug text-white/80">{toast.description}</p>}
              </div>
              <button
                type="button"
                aria-label="Dismiss"
                onClick={() => onRemove(toast.id)}
                className="text-white/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-full p-1 transition"
              >
                <XCircle className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>,
    document.body,
  );
};

export const toast = (() => {
  type Listener = (toasts: Toast[]) => void;
  const listeners = new Set<Listener>();
  let toasts: Toast[] = [];

  const notify = () => {
    listeners.forEach((listener) => listener(toasts));
  };

  const add = (toast: Omit<Toast, "id">) => {
    const id = Math.random().toString(36).slice(2, 9);
    const duration = toast.duration ?? 4000;
    const next: Toast = { id, duration, ...toast };
    toasts = [...toasts, next];
    notify();

    window.setTimeout(() => {
      remove(id);
    }, duration);

    return id;
  };

  const remove = (id: string) => {
    toasts = toasts.filter((toast) => toast.id !== id);
    notify();
  };

  const subscribe = (listener: Listener) => {
    listeners.add(listener);
    listener(toasts);
    return () => {
      listeners.delete(listener);
    };
  };

  return {
    success: (title: string, description?: string) =>
      add({ title, description, variant: "success" }),
    error: (title: string, description?: string) =>
      add({ title, description, variant: "error" }),
    warning: (title: string, description?: string) =>
      add({ title, description, variant: "warning" }),
    info: (title: string, description?: string) =>
      add({ title, description, variant: "info" }),
    custom: add,
    remove,
    subscribe,
  };
})();

export const Toaster = () => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const unsubscribe = toast.subscribe((items) => setToasts(items));
    return () => {
      unsubscribe();
    };
  }, []);

  return <ToastContainer toasts={toasts} onRemove={toast.remove} />;
};

