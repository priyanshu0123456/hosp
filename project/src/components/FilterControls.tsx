'use client';

type FilterControlsProps = {
  propertyTypes: string[];
  years: string[];
  onTypeChange: (value: string) => void;
  onYearChange: (value: string) => void;
};

export default function FilterControls({
  propertyTypes,
  years,
  onTypeChange,
  onYearChange,
}: FilterControlsProps) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col sm:flex-row gap-4">
      <div className="flex-1">
        <label htmlFor="propertyType" className="block text-sm font-medium text-slate-600">
          Property Type
        </label>
        <select
          id="propertyType"
          onChange={(e) => onTypeChange(e.target.value)}
          className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500"
        >
          <option value="all">All Types</option>
          {propertyTypes.map((type) => (
            <option key={type} value={type}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          ))}
        </select>
      </div>
      <div className="flex-1">
        <label htmlFor="year" className="block text-sm font-medium text-slate-600">
          Year
        </label>
        <select
          id="year"
          onChange={(e) => onYearChange(e.target.value)}
          className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500"
        >
          <option value="all">All Years</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}