'use client';

import { useState, useMemo } from 'react';
import allExperiences from '@/data/hospitalityData.json';
import ExperienceCard from '@/components/ExperienceCard';
import FilterControls from '@/components/FilterControls';

export default function HomePage() {

  const [typeFilter, setTypeFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('all');

  
  const { filteredExperiences, uniqueTypes, uniqueYears } = useMemo(() => {
    
    const filtered = allExperiences.filter(exp => {
      const typeMatch = typeFilter === 'all' || exp.propertyType === typeFilter;
      const yearMatch = yearFilter === 'all' || exp.duration === yearFilter;
      return typeMatch && yearMatch;
    });

   
    const types = [...new Set(allExperiences.map(exp => exp.propertyType))];
    const years = [...new Set(allExperiences.map(exp => exp.duration))].sort((a, b) => Number(b) - Number(a));

    return { filteredExperiences: filtered, uniqueTypes: types, uniqueYears: years };
  }, [typeFilter, yearFilter]);

  return (
    <main className="container mx-auto max-w-4xl p-4 sm:p-6 md:p-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
          Hospitality Experience Explorer
        </h1>
        <p className="mt-2 text-lg text-slate-600">
          An interactive portfolio of professional experiences and projects.
        </p>
      </header>

     
      <section className="mb-8">
        <FilterControls
          propertyTypes={uniqueTypes}
          years={uniqueYears}
          onTypeChange={setTypeFilter}
          onYearChange={setYearFilter}
        />
      </section>

     
      <section>
        {filteredExperiences.length > 0 ? (
          <div className="space-y-6">
            {filteredExperiences.map((experience) => (
              <ExperienceCard key={experience.id} experience={experience} />
            ))}
          </div>
        ) : (
          <div className="text-center bg-white p-12 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold">No Experiences Found</h3>
            <p className="text-slate-500 mt-2">Try adjusting your filters to find what you're looking for.</p>
          </div>
        )}
      </section>
    </main>
  );
}