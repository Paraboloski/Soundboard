import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'icon';
  size?: 'sm' | 'md' | 'lg' | 'play';
}

export const Button: React.FC<ButtonProps> = ({
  children, variant = 'primary',
  size = 'md',
  className = '', ...props }) => {
  const baseStyle = "inline-flex items-center justify-center font-medium transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none rounded-lg";

  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-slate-700 text-white hover:bg-slate-600",
    danger: "bg-red-600 text-white hover:bg-red-700",
    ghost: "bg-transparent text-slate-300 hover:text-white hover:bg-slate-800",
    icon: "bg-transparent text-slate-400 hover:text-white rounded-full p-2"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2",
    lg: "px-6 py-3 text-lg",
    play: "w-24 h-24 rounded-full shadow-[0_8px_0_rgb(185,28,28)] active:shadow-[0_2px_0_rgb(185,28,28)] active:translate-y-[6px]", // 3D effect matching Myinstants
    icon: ""
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
};