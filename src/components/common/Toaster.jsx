import { createContext, useContext, useState } from "react";
import { useEffect } from "react";
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-react";

const ToastContext = createContext(null);

const toastStyles = {
  success: {
    icon: CheckCircle2,
    iconClass: "text-emerald-500",
  },
  error: {
    icon: XCircle,
    iconClass: "text-red-500",
  },
  warning: {
    icon: AlertTriangle,
    iconClass: "text-amber-500",
  },
  info: {
    icon: Info,
    iconClass: "text-blue-500",
  },
};

const ToastItem = ({ toast, onRemove }) => {
  const { icon: Icon, iconClass } = toastStyles[toast.type] || toastStyles.info;

  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, toast.duration);

    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onRemove]);

  return (
    <div
      role={toast.type === "error" ? "alert" : "status"}
      className="flex w-full items-start gap-3 rounded-xl border border-border bg-surface p-4 shadow-lg animate-in slide-in-from-right-5 fade-in duration-300"
    >
      <Icon size={21} className={`mt-0.5 shrink-0 ${iconClass}`} />

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">{toast.title}</p>

        {toast.message && (
          <p className="mt-1 text-xs leading-5 text-muted">{toast.message}</p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onRemove(toast.id)}
        aria-label="Dismiss notification"
        className="shrink-0 text-muted transition-colors hover:text-foreground"
      >
        <X size={17} />
      </button>
    </div>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }

  return context;
};

const Toaster = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const showToast = (type, title, message = "", duration = 3000) => {
    const id = crypto.randomUUID();

    setToasts((prev) => [...prev, { id, type, title, message, duration }]);

    return id;
  };

  const toast = {
    success: (title, message, duration) =>
      showToast("success", title, message, duration),

    error: (title, message, duration) =>
      showToast("error", title, message, duration),

    warning: (title, message, duration) =>
      showToast("warning", title, message, duration),

    info: (title, message, duration) =>
      showToast("info", title, message, duration),
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}

      {toasts.length > 0 && (
        <div className="fixed right-4 top-4 z-100 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
          {toasts.map((item) => (
            <ToastItem key={item.id} toast={item} onRemove={removeToast} />
          ))}
        </div>
      )}
    </ToastContext.Provider>
  );
};

export default Toaster;
