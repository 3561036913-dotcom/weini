export default function Footer() {
  return (
    <footer className="bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-gray-600 mb-4">© 2024 Portfolio AI. All rights reserved.</p>
          <div className="flex justify-center space-x-4">
            <a href="#" className="text-gray-600 hover:text-blue-600">GitHub</a>
            <a href="#" className="text-gray-600 hover:text-blue-600">LinkedIn</a>
            <a href="#" className="text-gray-600 hover:text-blue-600">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  )
}