import React from 'react';

const Card = ({ children, variant = 'default', className = '', onClick, ...props }) => {
  const baseClasses = 'card p-6';
  const variantClasses = {
    default: '',
    interactive: 'card-interactive'
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;