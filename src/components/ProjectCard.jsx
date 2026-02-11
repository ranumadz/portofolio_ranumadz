function ProjectCard({ title, description }) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:scale-105 transition">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-slate-400 text-sm">{description}</p>
    </div>
  )
}

export default ProjectCard