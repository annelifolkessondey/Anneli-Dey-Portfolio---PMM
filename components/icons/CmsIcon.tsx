
import React from 'react';

const CmsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M1.5 5.625c0-1.036.84-1.875 1.875-1.875h17.25c1.035 0 1.875.84 1.875 1.875v12.75c0 1.035-.84 1.875-1.875 1.875H3.375c-1.035 0-1.875-.84-1.875-1.875V5.625zM21 6.375H3v12h18V6.375z" clipRule="evenodd" />
    <path d="M5.25 8.25a.75.75 0 01.75-.75h12a.75.75 0 010 1.5H6a.75.75 0 01-.75-.75z" />
  </svg>
);

export default CmsIcon;
