import ProjectCard from "../components/ProjectCard"

function Projects() {
  return (
    <section className="max-w-6xl mx-auto py-24">
      <h2 className="text-3xl font-bold mb-10">Projects</h2>

     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <ProjectCard
          title="Portfolio Website"
          description="Personal portfolio built with React and Tailwind CSS."
        />
        <ProjectCard
          title="Landing Page"
          description="Responsive landing page using modern UI design."
        />
        <ProjectCard
          title="Dashboard UI"
          description="Admin dashboard layout with clean components."
        />
      </div>
    </section>
  )
}

export default Projects