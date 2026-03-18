import React from 'react';

const Button = ({ variant = 'primary', size = 'md', loading, disabled, children, className = '', ...props }) => {
  const baseStyle = 'inline-flex items-center justify-center font-medium transition-colors focus:outline-none';
  
  const variants = {
    primary: 'bg-primary hover:bg-primary-hover text-white rounded-lg',
    danger: 'bg-danger hover:bg-danger/90 text-white rounded-lg',
    ghost: 'bg-transparent border border-border text-text-secondary hover:bg-surface-elevated rounded-lg',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-md',
    lg: 'px-6 py-3 text-lg',
  };

  const classes = `${baseStyle} ${variants[variant]} ${sizes[size]} ${disabled || loading ? 'opacity-50 cursor-not-allowed' : ''} ${className}`;

  return (
    <button className={classes} disabled={disabled || loading} {...props}>
      {loading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
        </svg>
      )}
      {children}
    </button>
  );
};

export default Button;
