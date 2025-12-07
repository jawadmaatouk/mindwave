  import React from 'react';
    const CustomButton = ({ children, className = '', onClick}) => {
    const baseClasses = 'px-6 py-3 font-semibold rounded-full transition duration-300 shadow-md';
    return (
        <button 
        className={`${baseClasses} ${className}`}
        onClick={onClick}
        >
        {children}
        </button>
    );
    };
export default CustomButton;