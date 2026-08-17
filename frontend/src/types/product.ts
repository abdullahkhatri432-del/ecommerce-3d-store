export interface Image {
  id: string
  url: string
  altText?: string
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  price: number
  category: string
  stock: number
  images: string[] // URLs to product images
  modelUrl?: string // glTF/GLB model URL for 3D
}

export interface ProductSearchParams {
  search?: string
  category?: string
  minPrice?: number
  maxPrice?: number
  sort?: "price-asc" | "price-desc" | "createdAt-desc"
  page?: number
  limit?: number
}

export interface ProductListResponse {
  products: Product[]
  total: number
  page: number
  pages: number
}