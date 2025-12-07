  import React from 'react';
    const PageSection = ({ children, className = '', id = '' }) => {
    const baseClasses = 'py-16 md:py-24';
    const containerClasses = 'container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl';
    return (
      <section 
        id={id}
        className={`${baseClasses} ${className}`} 
        >
          <div className={containerClasses}>
            {children}
          </div>
      </section>
    );
    };
export default PageSection;