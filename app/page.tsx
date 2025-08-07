import Counter from '@/components/counter'
import ListView from '@/components/list-view'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          RAIQA Health Counter App
        </h1>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <Counter />
          <ListView />
        </div>
      </div>
    </main>
  )
}
