import React from 'react';

const Button = ({ children, onClick, className = '' }) => {
  return (
    <button
      onClick={onClick}
      className={`py-2 px-4 rounded-xl font-semibold transition-all ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
