import AIChatWindow from '../components/AIChatWindow'

export default function AIRole() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">AI Assistant</h1>
      <div className="max-w-4xl mx-auto">
        <AIChatWindow />
      </div>
    </div>
  )
}