'use client';

import React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

export type InputHTMLType = 'text' | 'email' | 'password' | 'number' | 'textarea';
export type InputVariant = 'default' | 'error' | 'success' | 'warning';
export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label?: string;
  htmlType?: InputHTMLType;
  variant?: InputVariant;
  size?: InputSize;
  error?: string;
  helperText?: string;
  rows?: number;
  icon?: React.ReactNode;
}

const variantStyles: Record<InputVariant, string> = {
  default: 'border-gray-300 focus:border-cyan-500 focus:ring-cyan-500',
  error: 'border-red-400 focus:border-red-500 focus:ring-red-500',
  success: 'border-green-400 focus:border-green-500 focus:ring-green-500',
  warning: 'border-amber-400 focus:border-amber-500 focus:ring-amber-500',
};

const sizeStyles: Record<InputSize, string> = {
  sm: 'px-3 py-1.5 text-sm rounded-md',
  md: 'px-4 py-2 text-base rounded-lg',
  lg: 'px-5 py-3 text-lg rounded-lg',
};

const variantColors: Record<InputVariant, string> = {
  default: 'text-gray-700',
  error: 'text-red-600',
  success: 'text-green-600',
  warning: 'text-amber-600',
};

export const Input = React.forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
  (
    {
      label,
      htmlType = 'text',
      variant = 'default',
      size = 'md',
      error,
      helperText,
      rows = 4,
      icon,
      className = '',
      disabled = false,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-') || 'input-field';
    const hasError = error && error.length > 0;
    const finalVariant = hasError ? 'error' : variant;

    const baseStyles = `
      w-full border-2 bg-white transition-all duration-200
      disabled:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-500
      focus:outline-none focus:ring-2 focus:ring-offset-2
      ${variantStyles[finalVariant]}
      ${sizeStyles[size]}
      ${icon ? 'pl-10' : ''}
      ${className}
    `;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            {label}
          </label>
        )}

        <div className="relative">
          {htmlType === 'textarea' ? (
            <textarea
              ref={ref as React.Ref<HTMLTextAreaElement>}
              id={inputId}
              rows={rows}
              disabled={disabled}
              className={baseStyles}
              {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
            />
          ) : (
            <input
              ref={ref as React.Ref<HTMLInputElement>}
              type={htmlType}
              id={inputId}
              disabled={disabled}
              className={baseStyles}
              {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
            />
          )}

          {icon && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
              {icon}
            </div>
          )}

          {!hasError && variant === 'success' && (
            <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
          )}

          {hasError && (
            <AlertCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500 w-5 h-5" />
          )}
        </div>

        {error && (
          <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
            <AlertCircle className="w-4 h-4" />
            {error}
          </p>
        )}

        {helperText && !error && (
          <p className={`text-sm mt-2 ${variantColors[finalVariant]}`}>
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';