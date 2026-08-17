import { useState, useEffect } from "react"
import type { Product, ProductSearchParams, ProductListResponse } from "../types/product"

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api"

export function useProducts(params: ProductSearchParams = {}) {
  const [products, setProducts] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function fetchProducts() {
      try {
        setLoading(true)
        const query = new URLSearchParams()

        if (params.search) query.append("search", params.search)
        if (params.category) query.append("category", params.category)
        if (params.minPrice !== undefined) query.append("minPrice", String(params.minPrice))
        if (params.maxPrice !== undefined) query.append("maxPrice", String(params.maxPrice))
        if (params.sort) query.append("sort", params.sort)
        query.append("page", String(params.page || 1))
        query.append("limit", String(params.limit || 10))

        const res = await fetch(`${API_BASE}/products?${query.toString()}`)
        if (!res.ok) throw new Error("Failed to fetch products")

        const data: ProductListResponse = await res.json()

        if (!cancelled) {
          setProducts(data.products)
          setTotal(data.total)
          setPage(data.page)
          setError(null)
        }
      } catch (err: any) {
        if (!cancelled) {
          setError(err.message)
          console.error("Product fetch error:", err)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchProducts()

    return () => {
      cancelled = true
    }
  }, [params.search, params.category, params.minPrice, params.maxPrice, params.sort, params.page])

  return { products, total, page, loading, error }
}