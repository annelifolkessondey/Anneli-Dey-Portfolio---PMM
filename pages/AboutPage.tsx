import React from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const images = [
  'https://i.imgur.com/hazhZW3.jpeg',
  'https://i.imgur.com/McbzTkE.jpeg',
  'https://i.imgur.com/Ebf2g5P.jpeg',
  'https://i.imgur.com/ytOkltd.jpeg',
  'https://i.imgur.com/HNSY6Cq.jpeg',
  'https://i.imgur.com/hWaj6Ib.jpeg',
  'https://i.imgur.com/5TZsWP0.jpeg',
  'https://i.imgur.com/71LUL4K.jpeg',
  'https://i.imgur.com/TnSzNXM.jpeg',
  'https://i.imgur.com/Afn5e7I.jpeg',
  'https://i.imgur.com/3MDkMur.jpeg',
  'https://i.imgur.com/NOHVHnA.jpeg',
];

const AnimatedImage: React.FC<{ src: string, alt: string }> = ({ src, alt }) => {
    const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
    return (
        <div ref={ref} className={`fade-in-section ${isVisible ? 'is-visible' : ''} mb-4 break-inside-avoid md:mb-6`}>
             <img src={src} alt={alt} className="w-full h-auto rounded-lg shadow-md transition-shadow duration-300 hover:shadow-xl" />
        </div>
    );
};

const AboutPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl text-center text-[#3B3632] mb-12">Beyond the Canvas (and Keyboard)!</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <p className="text-lg text-[#8B5E34] leading-relaxed text-justify">
            When I'm not designing learning experiences or shaping content, I can usually be found doing something active or creative - whether it's floral design, exploring the best coffee shops, or experiencing a new outdoor adventure.
            </p>
            <p className="text-lg text-[#8B5E34] leading-relaxed text-justify">
            From creating educational content to arranging a centerpiece, I'm guided by the same instincts: <span className="font-bold text-[#A97C67]">curiosity, craft, and connection.</span> The best work and the best moments have come from close attention to people, details, and what brings joy.
            </p>
        </div>
      </div>

      <div className="mt-20 columns-2 md:columns-3 gap-4 md:gap-6">
        {images.map((src, index) => (
          <AnimatedImage key={src} src={src} alt={`A photo from my life showing interests like hiking, coffee, and nature ${index + 1}`} />
        ))}
      </div>
    </div>
  );
};

export default AboutPage;