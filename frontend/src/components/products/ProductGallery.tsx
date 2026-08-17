import { useProducts } from "../hooks/use-products"
import { ProductCard } from "./ProductCard"
import { ThreeViewer } from "../ThreeViewer"
import { ChevronLeftChevronRight, Loader2, AlertCircle } from "lucide-react"

export interface ProductGalleryProps {
  className?: string
}

export const ProductGallery = ({ className }: ProductGalleryProps) => {
  const { products, loading, error } = useProducts()

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="text-muted" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-6 text-center">
        <AlertCircle className="text-destructive mb-2" />
        <p>Error loading products: {error}</p>
        <button
          onClick={() => {}}
          className="btn-primary mt-2"
        >
          Retry
        </button>
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="p-6 text-center">
        <p className="text-muted">No products found.</p>
      </div>
    )
  }

  return (
    <section className="py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6 text-foreground">
          Products
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Pagination placeholder */}
        {products.length > 0 && (
          <p className="mt-6 text-sm text-muted">
            Showing {products.length} of {total} products
          </p>
        )}
      </div>
    </section>
  )
}