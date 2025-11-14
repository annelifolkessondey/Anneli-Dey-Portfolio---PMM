// Fix: Import React to use React.ComponentType which was causing a 'Cannot find namespace "React"' error.
import React from 'react';

export enum ProjectContentType {
  VIDEO = 'video',
  IMAGE = 'image',
  LINK = 'link',
}

export interface ProjectContent {
  type: ProjectContentType;
  title: string;
  url: string; 
  thumbnail: string;
  category: string;
}

export interface Project {
  id: number;
  title: string;
  thumbnail: string;
  description: string;
  detailedDescription: string;
  tags: string[];
  content: ProjectContent[];
}

export interface Skill {
  name: string;
}