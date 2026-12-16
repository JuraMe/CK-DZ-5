export interface Product {
  id: number
  title: string
  category: string
  price: number
}

// Ответ GET https://dummyjson.com/products?limit=30
export interface ProductsResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}

export type LoadStatus = 'loading' | 'ready' | 'error'
