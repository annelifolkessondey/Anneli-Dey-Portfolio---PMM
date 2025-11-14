
import React from 'react';

const OpenAIIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M21.582 6.944a.75.75 0 01.278 1.038l-4.5 9a.75.75 0 01-1.038.278l-4.223-2.112-2.111 4.223a.75.75 0 01-1.316-.658l3-6a.75.75 0 011.06-.32l3.47 1.735 3.47-6.94a.75.75 0 011.038-.278z" clipRule="evenodd" />
    <path d="M3.901 8.242a.75.75 0 011.06 0l4.5 4.5a.75.75 0 010 1.06l-4.5 4.5a.75.75 0 11-1.06-1.06l4.5-4.5-4.5-4.5a.75.75 0 010-1.06z" />
  </svg>
);

export default OpenAIIcon;
