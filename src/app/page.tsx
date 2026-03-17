import SearchBar from './components/SearchBar'
import ProjectCard from './components/ProjectCard'
import { projects } from '@/lib/projects'

export default function Home() {
  const featuredProjects = projects.filter(project => project.featured)

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Hi, I'm a Creative Developer</h1>
        <p className="text-lg text-gray-600 mb-8">
          I create beautiful and functional websites and applications
        </p>
        <SearchBar />
      </div>

      <section className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  )
}