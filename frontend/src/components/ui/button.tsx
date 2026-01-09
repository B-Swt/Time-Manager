import React from 'react';

interface ButtonProps {
 text: string;
 onClick?: () => void;
 type?: 'button' | 'submit' | 'reset';
 disabled?: boolean;
 className?: string;
 hasMaxWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
 text,
 onClick,
 type = 'button',
 disabled = false,
 className = '',
hasMaxWidth = true
}) => {
 return (
  <button
   type={type}
   onClick={onClick}
   disabled={disabled}
   className={`${className}`}
   style={{
    backgroundColor: '#1e293b',
    color: '#ffffff',
    border: 'none',
    borderRadius: '12px',
    padding: '16px 24px',
    fontSize: '16px',
    fontWeight: '500',
    cursor: disabled ? 'not-allowed' : 'pointer',
    width: '100%',
    maxWidth: hasMaxWidth ? '300px' : 'none',
    transition: 'background-color 0.2s ease',
    opacity: disabled ? 0.6 : 1
   }}
   onMouseEnter={(e) => {
    if (!disabled) {
     e.currentTarget.style.backgroundColor = '#334155';
    }
   }}
   onMouseLeave={(e) => {
    if (!disabled) {
     e.currentTarget.style.backgroundColor = '#1e293b';
    }
   }}
  >
   {text}
  </button>
 );
};

export default Button;