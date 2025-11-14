
import React from 'react';

const RIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm2.14 12.55-1.82 2.73h-2.1L12.42 14H10.6v3.28H8.88V6.72h4.16a3.1 3.1 0 0 1 1.1.18 2.62 2.62 0 0 1 .9.52 2.37 2.37 0 0 1 .55.85 2.7 2.7 0 0 1 .2 1.1 2.5 2.5 0 0 1-.72 1.84 2.89 2.89 0 0 1-1.93.74h-1.12l2.2 3.3zM10.6 12.28h1.6a1.2 1.2 0 0 0 1.2-.5 1.13 1.13 0 0 0 .37-1 1.2 1.2 0 0 0-.37-1 1.2 1.2 0 0 0-1.2-.5h-1.6z"/>
  </svg>
);

export default RIcon;