import { useParams, useNavigate } from "react-router-dom"
import { useProduct } from "../hooks/use-product"
import { ThreeViewer } from "../ThreeViewer"
import { ProductCard } from "./ProductCard"
import { Loader2, XCircle } from "lucide-react"
import { useRouter } from "react-router-dom"

export const ProductDetailPage = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const router = useRouter()

  const {
    product,
    isLoading,
    error,
    loadProduct,
  } = useProduct(slug ?? "")

  // If no slug provided or product not found, go home
  if (!slug) {
    navigate("/")
    return null
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="text-primary" />
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="p-8 text-center">
        <XCircle className="text-destructive mb-4 text-4xl" />
        <h2 className="text-2xl font-bold">Product Not Found</h2>
        <p className="text-muted">The product you requested could not be found.</p>
        <button
          onClick={() => router.push("/")}
          className="btn-primary mt-4"
        >
          Go Home
        </button>
      </div>
    )
  }

  return (
    <section className="max-w-2xl mx-auto p-6">
      <div className="grid gap-6 md:grid-cols-2">
        {/* 3D Viewer */}
        <div>
          {product.modelUrl ? (
            <ThreeViewer modelUrl={product.modelUrl} />
          ) : (
            <div className="p-6 border rounded bg-muted">
              <p className="text-muted">No 3D model available</p>
            </div>
          )}
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-4">
            {product.name}
          </h1>

          <p className="text-muted mb-6">{product.description || ""}</p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Price */}
            <div>
              <p className="text-muted">Price</p>
              <p className="text-3xl font-semibold text-primary">
                {product.price?.toFixed(2)}
              </p>
            </div>

            {/* Stock */}
            <div>
              <p className="text-muted">Availability</p>
              <p className={product.stock > 0 ? "text-primary" : "text-destructive"}>
                {product.stock > 0 ? "In stock" : "Out of stock"}
                ({product.stock}+ available)
              </p>
            </div>
          </div>

          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-64 object-cover rounded mb-6"
          />

          <ProductCard
            product={{
              id: product.id,
              name: product.name,
              slug: product.slug,
              price: product.price,
              images: product.images,
              modelUrl: product.modelUrl,
            }}
          />

          <div>
            <p className="text-muted">Category: {product.category}</p>
            {product.stock > 0 && (
              <button
                onClick={() => alert("Add to cart functionality coming soon")}
                className="btn-primary w-full mt-4 py-3"
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}