
import React from 'react';

const CanvaIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zM9.913 7.534a2.33 2.33 0 0 1 2.302-.02c.8.463 1.29 1.34 1.29 2.303v4.417c0 .963-.48 1.84-1.29 2.303a2.33 2.33 0 0 1-2.302-.02c-.81-.462-1.3-1.34-1.3-2.303V9.837c0-.963.49-1.84 1.3-2.303z"/>
  </svg>
);

export default CanvaIcon;