import React from 'react';

export const FormGroup = ({ label, error, required, children, helpText }) => {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
          {required && <span className="text-red-600 ml-1">*</span>}
        </label>
      )}
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {helpText && !error && <p className="mt-1 text-sm text-gray-500">{helpText}</p>}
    </div>
  );
};

export const TextInput = React.forwardRef(({ error, ...props }, ref) => (
  <input
    ref={ref}
    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
      error
        ? 'border-red-500 focus:ring-red-500'
        : 'border-gray-300'
    }`}
    {...props}
  />
));

TextInput.displayName = 'TextInput';

export const Select = React.forwardRef(({ error, children, ...props }, ref) => (
  <select
    ref={ref}
    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
      error
        ? 'border-red-500 focus:ring-red-500'
        : 'border-gray-300'
    }`}
    {...props}
  >
    {children}
  </select>
));

Select.displayName = 'Select';

export const MultiSelect = React.forwardRef(({ error, children, ...props }, ref) => (
  <select
    ref={ref}
    multiple
    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
      error
        ? 'border-red-500 focus:ring-red-500'
        : 'border-gray-300'
    }`}
    {...props}
  >
    {children}
  </select>
));

MultiSelect.displayName = 'MultiSelect';
