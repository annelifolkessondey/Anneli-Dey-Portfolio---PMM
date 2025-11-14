
import React from 'react';

const DescriptIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8zm-2-9.5h4a2.5 2.5 0 0 1 0 5h-4a.5.5 0 0 1 0-1h4a1.5 1.5 0 0 0 0-3h-4a.5.5 0 0 1 0-1z"/>
  </svg>
);

export default DescriptIcon;