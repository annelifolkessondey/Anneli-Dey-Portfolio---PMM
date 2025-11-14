
import React, { useEffect, useRef, useState } from 'react';

const useScrollAnimation = <T extends HTMLElement,>() => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<T | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    });

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return { ref: domRef, isVisible };
};

export default useScrollAnimation;
