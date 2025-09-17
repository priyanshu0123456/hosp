'use client';

import { useState } from 'react';
import ProjectCard from './ProjectCard';

// Define the TypeScript types based on your JSON structure
type Project = {
  id: string;
  title: string;
  overview: string;
  tools?: string[];
  metrics?: { [key: string]: any } | null;
  initiatives?: { name: string; result: string }[];
};

type Experience = {
  id: string;
  property: string;
  propertyType: string;
  role: string;
  location: string;
  duration: string;
  projects: Project[];
};


export default function ExperienceCard({ experience }: { experience: Experience }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden">
      <button
        className="w-full p-4 text-left flex justify-between items-center hover:bg-slate-50 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div>
          <h3 className="text-xl font-bold text-sky-700">{experience.property}</h3>
          <p className="text-slate-600">{experience.role}</p>
          <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
            <span>📍 {experience.location}</span>
            <span>🗓️ {experience.duration}</span>
            <span className="capitalize bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full text-xs">
              {experience.propertyType}
            </span>
          </div>
        </div>
        <div className="transform transition-transform duration-200" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </div>
      </button>

      {/* Collapsible section for projects */}
      {isOpen && (
        <div className="p-4 bg-slate-50 border-t border-slate-200">
          <h4 className="text-lg font-semibold mb-3">Projects ({experience.projects.length})</h4>
          <div className="space-y-4">
            {experience.projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}