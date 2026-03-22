import React from 'react';
import { X } from 'lucide-react';

const Toast = ({ toast, onRemove }) => {
  React.useEffect(() => {
    const timer = setTimeout(() => onRemove(toast.id), 3000);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  const bgColor = {
    success: 'bg-green-50 border-green-200',
    error: 'bg-red-50 border-red-200',
    warning: 'bg-yellow-50 border-yellow-200',
    info: 'bg-blue-50 border-blue-200',
  }[toast.type];

  const textColor = {
    success: 'text-green-800',
    error: 'text-red-800',
    warning: 'text-yellow-800',
    info: 'text-blue-800',
  }[toast.type];

  const iconBgColor = {
    success: 'bg-green-100',
    error: 'bg-red-100',
    warning: 'bg-yellow-100',
    info: 'bg-blue-100',
  }[toast.type];

  const iconColor = {
    success: 'text-green-600',
    error: 'text-red-600',
    warning: 'text-yellow-600',
    info: 'text-blue-600',
  }[toast.type];

  return (
    <div
      className={`border ${bgColor} ${textColor} rounded-lg p-4 flex items-start gap-3 shadow-md animate-slideIn min-w-max`}
    >
      <div className={`${iconBgColor} ${iconColor} rounded-full p-2 flex-shrink-0`}>
        {toast.type === 'success' && <span className="font-bold">✓</span>}
        {toast.type === 'error' && <span className="font-bold">✕</span>}
        {toast.type === 'warning' && <span className="font-bold">⚠</span>}
        {toast.type === 'info' && <span className="font-bold">ⓘ</span>}
      </div>
      <div className="flex-1">
        <p className="font-medium">{toast.message}</p>
      </div>
      <button
        onClick={() => onRemove(toast.id)}
        className="text-gray-400 hover:text-gray-600 flex-shrink-0"
      >
        <X size={18} />
      </button>
    </div>
  );
};

export const ToastContainer = ({ toasts, onRemove }) => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 max-w-md z-50">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
};
