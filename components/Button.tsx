import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className, ...props }) => {
  const baseStyles = "px-8 py-3 rounded-md font-semibold text-base transition-all duration-300 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variantStyles = {
    primary: "bg-[#a97c67] text-white hover:bg-[#9a6f5a] focus:ring-[#a97c67]",
    secondary: "bg-transparent text-[#a97c67] border border-[#a97c67] hover:bg-[#a97c67] hover:text-white focus:ring-[#a97c67]",
  };

  return (
    <button className={`${baseStyles} ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;