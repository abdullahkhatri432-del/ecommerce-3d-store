import { useState, useEffect } from "react"
import type { Product } from "../types/product"

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api"

export function useProduct(slug: string) {
  const [product, setProduct] = useState<Product | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function fetchProduct() {
      try {
        const res = await fetch(`${API_BASE}/products/${slug}`)

        if (!res.ok) {
          throw new Error("Product not found (404)")
        }

        const data = await res.json()

        if (!cancelled) {
          setProduct(data)
          setIsLoading(false)
          setError(null)
        }
      } catch (err: any) {
        if (!cancelled) {
          setError(err.message)
          setIsLoading(false)
        }
      }
    }

    fetchProduct()

    return () => {
      cancelled = true
    }
  }, [slug])

  return { product, isLoading, error, loadProduct: fetchProduct }
}