import { useParams } from 'next/navigation'
import { projects } from '@/lib/projects'
import Image from 'next/image'

export default function WorkDetail() {
  const params = useParams()
  const project = projects.find(p => p.id === params.id)

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <p className="text-lg">The project you're looking for doesn't exist.</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{project.title}</h1>
        <p className="text-gray-600 mb-4">{project.category}</p>
        <div className="w-full h-64 bg-gray-200 rounded-lg mb-6 overflow-hidden">
          <Image 
            src={`/projects/${project.image}`} 
            alt={project.title} 
            fill 
            className="object-cover"
          />
        </div>
        <div className="prose max-w-none">
          <p>{project.description}</p>
        </div>
      </div>
    </div>
  )
}