'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

type ToastType = 'success' | 'error' | 'warning' | 'info';
type ToastPosition = 'top-right' | 'top-center' | 'bottom-right' | 'bottom-center';

interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
  position?: ToastPosition;
}

interface ToastContextType {
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

const toastStyles: Record<ToastType, { bg: string; text: string; icon: React.ReactNode }> = {
  success: {
    bg: 'bg-green-500',
    text: 'text-white',
    icon: <CheckCircle className="w-5 h-5" />,
  },
  error: {
    bg: 'bg-red-500',
    text: 'text-white',
    icon: <AlertCircle className="w-5 h-5" />,
  },
  warning: {
    bg: 'bg-amber-500',
    text: 'text-white',
    icon: <AlertTriangle className="w-5 h-5" />,
  },
  info: {
    bg: 'bg-blue-500',
    text: 'text-white',
    icon: <Info className="w-5 h-5" />,
  },
};

const positionStyles: Record<ToastPosition, string> = {
  'top-right': 'top-4 right-4',
  'top-center': 'top-4 left-1/2 transform -translate-x-1/2',
  'bottom-right': 'bottom-4 right-4',
  'bottom-center': 'bottom-4 left-1/2 transform -translate-x-1/2',
};

interface ToastItemProps {
  toast: ToastMessage;
  onRemove: (id: string) => void;
}

const ToastItem: React.FC<ToastItemProps> = ({ toast, onRemove }) => {
  const [isVisible, setIsVisible] = useState(true);

  React.useEffect(() => {
    const duration = toast.duration || 5000;
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onRemove(toast.id), 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onRemove]);

  const styles = toastStyles[toast.type];

  return (
    <div
      className={`
        fixed ${positionStyles[toast.position || 'top-right']}
        ${styles.bg} ${styles.text}
        rounded-lg shadow-lg p-4 flex items-center gap-3
        transition-all duration-300 animate-fade-in
        ${!isVisible ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}
        max-w-sm z-50
      `}
    >
      <div className="shrink-0">{styles.icon}</div>
      <div className="flex-1">
        <p className="text-sm font-medium">{toast.message}</p>
      </div>
      <button
        onClick={() => {
          setIsVisible(false);
          setTimeout(() => onRemove(toast.id), 300);
        }}
        className="shrink-0 ml-2 hover:opacity-75 transition-opacity"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = Math.random().toString(36).substr(2, 9);
      const newToast: ToastMessage = {
        ...toast,
        id,
        duration: toast.duration || 5000,
        position: toast.position || 'top-right',
      };

      setToasts(prev => [...prev, newToast]);
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <div className="fixed inset-0 pointer-events-none">
        {toasts.map(toast => (
          <ToastItem
            key={toast.id}
            toast={toast}
            onRemove={removeToast}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
};

interface Toast {
  type: ToastType;
  message: string;
  duration?: number;
  position?: ToastPosition;
}

export const Toast = {
  success: (message: string, duration?: number) => ({
    type: 'success' as const,
    message,
    duration,
  }),
  error: (message: string, duration?: number) => ({
    type: 'error' as const,
    message,
    duration,
  }),
  warning: (message: string, duration?: number) => ({
    type: 'warning' as const,
    message,
    duration,
  }),
  info: (message: string, duration?: number) => ({
    type: 'info' as const,
    message,
    duration,
  }),
};