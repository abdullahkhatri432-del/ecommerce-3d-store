import { Link } from "react-router-dom"
import { ThreeViewer } from "../ThreeViewer"

export interface ProductCardProps {
  product: {
    id: string
    name: string
    slug: string
    price: number | null
    images: string[]
    modelUrl?: string
  }
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const hasModel = !!product.modelUrl

  return (
    <Link
      to `/product/${product.slug}`
      className="block rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
    >
      <div className="relative">
        {/* Product Image */}
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-48 object-cover transition-opacity duration-300 group-hover:opacity-80"
        />

        {/* 3D Model Badge if available */}
        {hasModel && (
          <div
            absolute
            top-2 right-2
            bg-primary text-white text-xs px-2 py-1 rounded
          >
            3D View
          </div>
        )}

        {/* Favorite/Badge area */}
        <div className="absolute top-2 left-2 flex items-center space-x-1">
          {/* Wishlist icon could go here */}
        </div>
      </div>

      <div className="p-4">
        <h3 className="line-clamp-2 text-capitalize text-lg font-medium">{product.name}</h3>
        <p className="mt-1 text-primary font-medium">{product.price?.toFixed(2)}</p>
      </div>
    </Link>
  )
}