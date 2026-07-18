export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  image: string;
  githubUrl: string;
  liveUrl: string;
  category: 'data-science' | 'web-dev' | 'ai';
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  description: string;
  achievements?: string[];
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'data' | 'tools';
  percentage: number; // For animated progress bars
  iconName: string; // Will map to a Lucide icon
}

export interface WhatIDo {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  caption: string;
  category: string;
}

export interface Achievement {
  id: string;
  count: number;
  suffix: string;
  label: string;
  iconName: string;
}

export interface FunFact {
  id: string;
  fact: string;
  iconName: string;
}
