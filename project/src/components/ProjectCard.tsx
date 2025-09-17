// This defines the structure of a Project, useful for type safety with TypeScript
type Project = {
  id: string;
  title: string;
  overview: string;
  tools?: string[];
  metrics?: { [key: string]: any } | null;
  initiatives?: { name: string; result: string }[];
  // Add other fields from your JSON if needed
};

export default function ProjectCard({ project }: { project: Project }) {
  // A helper to render metrics, gracefully handles null or empty metrics object
  const renderMetrics = () => {
    if (!project.metrics || Object.keys(project.metrics).length === 0) {
      return <p className="text-sm text-slate-500 italic">No metrics available.</p>;
    }
    return (
      <div className="grid grid-cols-2 gap-2 text-sm">
        {Object.entries(project.metrics).map(([key, value]) => (
          <div key={key}>
            <span className="font-semibold capitalize">{key.replace(/([A-Z])/g, ' $1')}: </span>
            <span>{value ?? 'N/A'}</span>
          </div>
        ))}
      </div>
    );
  };
  
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-md p-4">
      <h4 className="font-bold text-lg text-slate-800">{project.title}</h4>
      <p className="mt-1 text-slate-600">{project.overview}</p>

      {/* Tools Section - only renders if tools array exists and is not empty */}
      {project.tools && project.tools.length > 0 && (
        <div className="mt-3">
          <h5 className="font-semibold text-sm">Tools Used:</h5>
          <div className="flex flex-wrap gap-2 mt-1">
            {project.tools.map((tool) => (
              <span key={tool} className="bg-sky-100 text-sky-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                {tool}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Metrics Section */}
      <div className="mt-3">
        <h5 className="font-semibold text-sm">Key Metrics:</h5>
        <div className="mt-1 p-3 bg-white rounded border border-dashed">
          {renderMetrics()}
        </div>
      </div>

      {/* Initiatives Section - only renders if initiatives array exists and is not empty */}
      {project.initiatives && project.initiatives.length > 0 && (
        <div className="mt-3">
          <h5 className="font-semibold text-sm">Key Initiatives:</h5>
          <ul className="list-disc list-inside mt-1 space-y-1 text-slate-600">
            {project.initiatives.map((item) => (
              <li key={item.name}>
                <span className="font-semibold">{item.name}:</span> {item.result}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}