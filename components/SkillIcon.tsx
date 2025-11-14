import React from 'react';

interface SkillIconProps {
  name: string;
}

const SkillIcon: React.FC<SkillIconProps> = ({ name }) => {
  return (
    <div className="group">
      <div className="w-auto h-auto px-5 py-3 bg-white rounded-lg shadow-sm flex items-center justify-center transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-1 group-hover:scale-105">
        <span className="font-semibold text-[#A97C67] whitespace-nowrap">{name}</span>
      </div>
    </div>
  );
};

export default SkillIcon;