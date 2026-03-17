import Link from 'next/link'
import Image from 'next/image'

interface Project {
  id: string
  title: string
  description: string
  category: string
  image: string
  featured: boolean
}
// 或者import { Project } from "@/lib/projects";  // 从刚才的数据文件导入类型
interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
     // 点击整个卡片跳转到详情页
    <Link href={`/work/${project.id}`} className="block group">
      <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
        <div className="w-full h-48 bg-gray-200 relative">
          <Image 
            src={`/projects/${project.image}`} 
            alt={project.title} 
            fill 
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        <div className="p-6">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm mb-3">
            {project.category}
          </span>
          <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
            {project.title}
          </h3>
          <p className="text-gray-600 mb-4 line-clamp-2">
            {project.description}
          </p>
          <div className="flex items-center text-blue-600 font-medium">
            View Details
            <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  )
}