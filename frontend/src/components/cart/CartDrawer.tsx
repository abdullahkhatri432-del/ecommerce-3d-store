import { useCart } from "../hooks/use-cart"
import { useRouter } from "react-router-dom"
import { XMark } from "lucide-react"

export const CartDrawer = () => {
  const { items, total, addItem, removeItem, clearCart } = useCart()
  const router = useRouter()

  const handleCheckout = async () => {
    if (items.length === 0) {
      alert("Your cart is empty")
      return
    }
    // Navigate to checkout page or create order
    router.push("/checkout")
  }

  return (
    <div
      className="fixed right-0 top-0 h-full w-64 bg-white shadow-lg transform translate-x-full transition-transform duration-300 ease-out z-50"
      role="dialog"
      aria-modal="true"
    >
      {/* Handle close on overlay click */}
      <div
        className="fixed inset-0 bg-black/40 opacity-0 transition-opacity duration-300"
        onClick={() => setCartOpen(false)}
      />

      {/* Cart content */}
      <div className="mx-4 md:mx-6 py-6 h-full overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">My Cart</h2>
          <button
            onClick={() => clearCart()}
            className="text-secondary hover:text-destructive transition-colors"
            aria-label="Clear cart"
          >
            <XMark className="h-5 w-5" />
          </button>
        </div>

        {/* Empty cart state */}
        {items.length === 0 ? (
          <div className="text-center py-12 text-muted">
            <p>Your cart is empty</p>
            <a href="/" className="btn-secondary mt-2">Continue Shopping</a>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Cart items */}
            {items.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <img
                  src={item.image}
                  alt={item.productName}
                  className="w-12 h-12 object-cover rounded"
                />
                <div className="flex-1 ml-4">
                  <p className="font-medium">{item.productName}</p>
                  <p className="text-sm text-muted">×{item.quantity}</p>
                </div>
                <p className="font-medium text-primary">${item.price.toFixed(2)}</p>
                <button
                  onClick={() => removeItem(item.productId)}
                  className="text-secondary hover:text-destructive text-sm transition-colors"
                  aria-label="Remove item"
                >
                  Remove
                </button>
              </div>
            )}

            {/* Cart footer */}
            <div className="pt-4 border-t flex justify-between items-start">
              <div>
                <p className="text-muted">Items</p>
                <p className="font-medium">{items.length}</p>
              </div>
              <div>
                <p className="text-muted">Total</p>
                <p className="text-2xl font-semibold text-primary">${total.toFixed(2)}</p>
              </div>
            </div>

            <div className="mt-6 w-full">
              <button
                onClick={handleCheckout}
                className="btn-primary w-full py-3 px-4"
                disabled={items.length === 0}
              >
                Pay with Stripe (${total.toFixed(2)})
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}