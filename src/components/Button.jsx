import React from 'react';
import './Button.css';

const Button = ({ children, variant = 'primary', fluid = false, disabled, onClick, type = 'button', className = '' }) => {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${fluid ? 'btn-fluid' : ''} ${className}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
