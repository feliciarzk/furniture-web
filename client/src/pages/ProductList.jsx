import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getCategories, getProducts } from '../lib/api'

const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')

export default function ProductList() {
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams] = useSearchParams()
  const activeCategory = searchParams.get('category')

  useEffect(() => {
    getCategories().then(setCategories)
  }, [])

  useEffect(() => {
    setLoading(true)
    getProducts(activeCategory).then((data) => {
      setProducts(data)
      setLoading(false)
    })
  }, [activeCategory])

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        <Link
          to="/"
          className={`rounded-full border px-4 py-1 text-sm ${!activeCategory ? 'bg-stone-800 text-white' : 'bg-white'}`}
        >
          Semua
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            to={`/?category=${c.slug}`}
            className={`rounded-full border px-4 py-1 text-sm ${activeCategory === c.slug ? 'bg-stone-800 text-white' : 'bg-white'}`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      {loading ? (
        <p className="text-stone-500">Memuat...</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <Link
              key={p.id}
              to={`/produk/${p.slug}`}
              className="overflow-hidden rounded-lg border bg-white transition hover:shadow-md"
            >
              <div className="flex h-40 items-center justify-center bg-stone-200 text-sm text-stone-500">
                Foto produk
              </div>
              <div className="p-3">
                <p className="text-xs text-stone-500">{p.category.name}</p>
                <h2 className="font-semibold leading-tight">{p.name}</h2>
                <p className="mt-1 text-sm">{rupiah(p.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  )
}