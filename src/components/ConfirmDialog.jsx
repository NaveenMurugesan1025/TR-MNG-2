import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';

export const ConfirmDialog = ({ isOpen, title, message, onConfirm, onCancel, isDangerous }) => {
  if (!isOpen) return null;

  const bgColor = isDangerous ? 'bg-red-50' : 'bg-blue-50';
  const textColor = isDangerous ? 'text-red-800' : 'text-blue-800';
  const buttonColor = isDangerous
    ? 'bg-red-600 hover:bg-red-700'
    : 'bg-blue-600 hover:bg-blue-700';
  const iconColor = isDangerous ? 'text-red-600' : 'text-blue-600';

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className={`${bgColor} rounded-lg shadow-xl max-w-md w-full mx-4 p-6`}>
        <div className="flex items-start gap-4">
          <div className={`${iconColor} flex-shrink-0`}>
            <AlertTriangle size={24} />
          </div>
          <div className="flex-1">
            <h3 className={`text-lg font-bold ${textColor} mb-2`}>{title}</h3>
            <p className={`${textColor} opacity-90 text-sm mb-6`}>{message}</p>

            <div className="flex gap-3">
              <button
                onClick={onCancel}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className={`flex-1 px-4 py-2 ${buttonColor} text-white rounded-lg transition font-medium`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
