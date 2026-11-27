import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProduct } from '../lib/api'

const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')

export default function ProductDetail() {
  const { slug } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {
    getProduct(slug).then(setProduct)
  }, [slug])

  if (!product) return <p className="text-stone-500">Memuat...</p>

  return (
    <>
      <Link to="/" className="text-sm text-stone-500">&larr; Kembali ke katalog</Link>

      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <div className="flex h-80 items-center justify-center rounded-lg bg-stone-200 text-stone-500">
          Foto produk
        </div>

        <div>
          <p className="text-sm text-stone-500">{product.category.name}</p>
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p className="mt-2 text-xl">{rupiah(product.price)}</p>
          <p className="mt-4 text-stone-600">{product.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-y-2 text-sm">
            <dt className="text-stone-500">Gaya</dt>
            <dd className="capitalize">{product.style}</dd>
            <dt className="text-stone-500">Bahan</dt>
            <dd className="capitalize">{product.material}</dd>
            <dt className="text-stone-500">Warna</dt>
            <dd className="capitalize">{product.color}</dd>
            <dt className="text-stone-500">Ukuran (P x L x T)</dt>
            <dd>{product.width} x {product.depth} x {product.height} cm</dd>
          </dl>
        </div>
      </div>
    </>
  )
}