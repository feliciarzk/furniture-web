import { Routes, Route, Link } from 'react-router-dom'
import ProductList from './pages/ProductList'
import ProductDetail from './pages/ProductDetail'

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-800">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <Link to="/" className="text-xl font-bold">Furniture Web</Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/produk/:slug" element={<ProductDetail />} />
        </Routes>
      </main>
    </div>
  )
}