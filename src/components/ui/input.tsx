'use client';

import React, {
  InputHTMLAttributes,
  ReactNode,
  TextareaHTMLAttributes,
  useState,
} from 'react';
import { cn } from '@/lib/utils';
import { Eye, EyeOff, Mail, Search, Lock } from 'lucide-react';

type Props = { value: string; className?: string; placeholder?: string };

export const ReadOnlyInput = (props: Props) => {
  return (
    <input
      disabled
      readOnly
      className={'outline-none ring-0 ' + props.className}
      type='text'
      placeholder={props.placeholder}
      value={props.value}
    />
  );
};
export const RedStar = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <span className={cn('text-sm font-semibold text-[#FF0000]', className)}>
      {children}
    </span>
  );
};

export const Input = ({
  className = ' ',
  isError: hasError = false,
  isSuccess = false,
  disabled = false,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  isError?: boolean;
  isSuccess?: boolean;
}) => {
  return (
    <input
      className={`py-2 px-2 ring-0 border rounded ${
        hasError
          ? 'border-red-400 outline-red-400'
          : isSuccess
          ? 'border-[#5FA53A] outline-[#5FA53A]'
          : 'outline-primary border-black/20'
      } ${disabled ? 'bg-[#F7F8F8]' : 'bg-white'} ${className}`}
      disabled={disabled}
      {...props}
    />
  );
};

export const TextAera = ({
  className = 'p-4',
  isError = false,
  isSuccess = false,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & {
  isError?: boolean;
  isSuccess?: boolean;
}) => {
  return (
    <textarea
      className={`${className} ring-0 border rounded ${
        isError
          ? 'border-red-400 outline-red-400'
          : isSuccess
          ? 'border-[#5FA53A] outline-[#5FA53A]'
          : 'outline-primary border-black/20'
      }`}
      {...props}
    />
  );
};

type ReachInputProps = InputHTMLAttributes<HTMLInputElement> & {
  isError?: boolean;
  isSuccess?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
  showLeading?: boolean;
  showTrailing?: boolean;
};

export const RichInput = ({
  className = ' ',
  isError = false,
  isSuccess = false,
  trailing,
  leading,
  showLeading = true,
  showTrailing = true,
  ...props
}: ReachInputProps) => {
  return (
    <div
      className={`py-2 px-2 ring-0 border rounded flex items-center ${
        isError
          ? 'border-red-400'
          : isSuccess
          ? 'border-[#5FA53A] outline-[#5FA53A]'
          : 'focus-within:border-primary focus-within:ring-primary focus-within:ring border-black/20'
      } `}
    >
      {showLeading && leading}
      <input className={`outline-none ${className}`} {...props} />
      {showTrailing && trailing}
    </div>
  );
};



export const PasswordInput = (props: ReachInputProps) => {
  const [visiblePassword, setPasswordVisible] = useState(false);
  return (
    <RichInput
      {...props}
      type={visiblePassword ? 'text' : 'password'}
      leading={<Lock className='w-5 mr-1 text-gray-scale' />}
      trailing={
        <button
          type='button'
          onClick={() => setPasswordVisible(!visiblePassword)}
        >
          {visiblePassword ? (
            <EyeOff className='w- text-gray-scale' />
          ) : (
            <Eye className='w-5 text-gray-scale' />
          )}
        </button>
      }
    />
  );
};