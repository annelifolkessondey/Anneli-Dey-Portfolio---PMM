import React, { useState } from 'react';
import { Project, ProjectContent, ProjectContentType } from '../types';

const ProjectDetailModal: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => {
  const [enlargedImageUrl, setEnlargedImageUrl] = useState<string | null>(null);

  const contentByCategory = project.content.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, ProjectContent[]>);

  const categories = Object.keys(contentByCategory);

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center p-4"
        onClick={onClose}
      >
        <div 
          className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-8 relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 text-[#7B5B4D] hover:text-[#3B3632] transition-colors z-10"
            aria-label="Close project details"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
          
          <h2 className="text-3xl font-bold mb-4">{project.title}</h2>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map(tag => (
              <span key={tag} className="bg-[#a97c67]/10 text-[#8B5E34] text-sm font-medium px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
          <p className="text-[#7B5B4D] leading-relaxed mb-8">{project.detailedDescription}</p>

          {categories.map((category, index) => {
            const items = contentByCategory[category];
            return (
              <div key={category} className={`${index > 0 ? 'border-t border-gray-200 pt-8' : ''} mb-8`}>
                <h3 className="text-2xl font-semibold mb-6">{category}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {items.map((item, itemIndex) => (
                      <div key={itemIndex}>
                        <h4 className="font-semibold mb-2">{item.title}</h4>
                        {(() => {
                          switch (item.type) {
                            case ProjectContentType.LINK:
                              return (
                                <a href={item.url} target="_blank" rel="noopener noreferrer" className="block rounded-lg overflow-hidden shadow-md group">
                                  <div className="relative">
                                    <img src={item.thumbnail} alt={item.title} className="w-full h-auto object-cover aspect-video" />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                      <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path></svg>
                                    </div>
                                  </div>
                                </a>
                              );
                            case ProjectContentType.VIDEO:
                                const videoIdMatch = item.url.match(/vimeo\.com\/(\d+)/);
                                if (videoIdMatch) {
                                  const videoId = videoIdMatch[1];
                                  const embedUrl = `https://player.vimeo.com/video/${videoId}?title=0&byline=0&portrait=0`;
                                  return (
                                    <div className="aspect-video rounded-lg overflow-hidden shadow-md">
                                      <iframe
                                        src={embedUrl}
                                        className="w-full h-full"
                                        frameBorder="0"
                                        allow="autoplay; fullscreen; picture-in-picture"
                                        allowFullScreen
                                        title={item.title}
                                      ></iframe>
                                    </div>
                                  );
                                }
                                return <p>Invalid video URL.</p>;
                            case ProjectContentType.IMAGE:
                              return (
                                <button onClick={() => setEnlargedImageUrl(item.url)} className="w-full block group" aria-label={`View larger image for ${item.title}`}>
                                  <img 
                                    src={item.url} 
                                    alt={item.title} 
                                    className="rounded-lg shadow-md w-full h-auto object-top object-cover aspect-[4/3] transition-transform duration-300 group-hover:scale-105" 
                                  />
                                </button>
                              );
                            default:
                                return null;
                          }
                        })()}
                      </div>
                    ))}
                  </div>
              </div>
            );
          })}
        </div>
      </div>

      {enlargedImageUrl && (
        <div 
          className="fixed inset-0 bg-black/80 z-[60] flex justify-center items-center p-4 cursor-pointer"
          onClick={() => setEnlargedImageUrl(null)}
          aria-modal="true"
          role="dialog"
        >
          <div 
            className="relative w-full max-w-4xl" 
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={enlargedImageUrl} 
              alt="Enlarged view" 
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl cursor-default"
            />
            <button
              onClick={() => setEnlargedImageUrl(null)}
              className="absolute -top-3 -right-3 bg-white rounded-full p-2 text-gray-800 hover:bg-gray-200 transition shadow-lg"
              aria-label="Close enlarged view"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectDetailModal;