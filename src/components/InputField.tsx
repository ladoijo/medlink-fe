import type { InputHTMLAttributes } from 'react';

type InputVariant = 'light' | 'dark';

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
  variant?: InputVariant;
  requiredMark?: boolean;
  inputClassName?: string;
}

const InputField = ({
  id,
  label,
  error,
  variant = 'light',
  requiredMark,
  className = '',
  inputClassName = '',
  type = 'text',
  ...inputProps
}: InputFieldProps) => {
  const baseInput = 'w-full rounded-sm px-4 py-2 focus:outline-none focus:ring-2 transition-colors';
  const variantClasses =
    variant === 'dark'
      ? 'bg-black/20 text-white placeholder:text-gray-400 border border-white/10 focus:ring-blue-500/50'
      : 'bg-black/5 border border-gray-200 text-gray-900 placeholder:text-gray-500 focus:ring-gray-500';
  const errorClasses =
    variant === 'dark'
      ? 'border-red-500/50 focus:ring-red-500/50'
      : 'border-red-500 focus:ring-red-500/50';
  const labelClasses = variant === 'dark' ? 'text-gray-300' : 'text-gray-900';

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className={`text-sm font-medium ${labelClasses}`}>
        {label} {requiredMark ? <span className="text-red-400">*</span> : null}
      </label>
      <input
        id={id}
        type={type}
        className={`${baseInput} ${variantClasses} ${error ? errorClasses : ''} ${inputClassName}`}
        aria-invalid={Boolean(error)}
        {...inputProps}
      />
      {error ? <span className="text-xs text-red-400">{error}</span> : null}
    </div>
  );
};

export default InputField;
