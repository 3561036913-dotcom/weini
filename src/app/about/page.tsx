export default function About() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">About Me</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Background</h2>
          <p className="mb-4">
            I'm a creative developer with over 5 years of experience in web development. I specialize in creating beautiful, responsive, and functional websites and applications.
          </p>
          <p className="mb-4">
            My expertise includes React, Next.js, TypeScript, and Tailwind CSS. I'm also passionate about AI and machine learning, and I'm constantly exploring new technologies to enhance my skills.
          </p>
          <h2 className="text-2xl font-semibold mb-4 mt-8">Skills</h2>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">React</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">Next.js</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">TypeScript</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">Tailwind CSS</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">Node.js</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">AI/ML</span>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="w-64 h-64 bg-gray-200 rounded-full flex items-center justify-center">
            <span className="text-4xl font-bold text-gray-400">Avatar</span>
          </div>
        </div>
      </div>
    </div>
  )
}