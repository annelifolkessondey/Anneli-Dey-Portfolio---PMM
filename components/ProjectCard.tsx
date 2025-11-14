import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  return (
    <div 
      className="bg-white rounded-2xl shadow-md overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
      onClick={onClick}
    >
      <div className="w-full h-64 bg-[#A97C67] flex items-center justify-center p-8">
        <img src={project.thumbnail} alt={`${project.title} icon`} className="max-w-full max-h-full object-contain brightness-0 invert" />
      </div>
      <div className="p-8">
        <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
        <p className="text-[#7B5B4D] mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span key={tag} className="bg-[#a97c67]/10 text-[#8B5E34] text-sm font-medium px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;