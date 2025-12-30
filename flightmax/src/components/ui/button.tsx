import { cn } from '@/lib/utils';
import * as React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' ;
  size?:  'md' | 'lg' ;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    
  
    const baseStyles = 'inline-flex items-center justify-center rounded-xl font-medium transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none';


    const variants = {
      primary: 'rounded-xl bg-[#2144a0] px-7 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1a3680] active:scale-95', // Как кнопка "Add" на макете
      secondary: 'rounded-[14px]  bg-[#e9ebf3] border border-[#d1d5e3]px-5 py-2 text-[15px] font-bold text-black shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-md active:scale-95 transition-all', // Как кнопка "Оформить"
      
    };

    const sizes = {
     
      md: 'h-10 px-5 text-sm min-w-28',
      lg: 'h-12 px-8 text-base min-w-28',
     
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export { Button };