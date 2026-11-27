const API_URL = import.meta.env.VITE_API_URL

export async function getCategories() {
  const res = await fetch(`${API_URL}/categories`)
  return res.json()
}

export async function getProducts(category) {
  const query = category ? `?category=${category}` : ''
  const res = await fetch(`${API_URL}/products${query}`)
  return res.json()
}

export async function getProduct(slug) {
  const res = await fetch(`${API_URL}/products/${slug}`)
  return res.json()
}