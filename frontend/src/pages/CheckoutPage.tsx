import { useState } from "react"
import { useCart } from "../hooks/use-cart"
import { useRouter } from "react-router-dom"
import { loadStripe } from "@stripe/stripe-js"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY as string)

export const CheckoutForm = () => {
  const { items, total } = useCart()
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ items, totalAmount: total }),
      })

      const { sessionId } = await res.json()

      // Redirect to Stripe Checkout
      const stripe = await stripePromise
      if (!stripe) {
        throw new Error("Stripe not loaded")
      }

      const { error } = await stripe.redirectToCheckout({
        sessionId: sessionId,
      })

      if (error) {
        throw error
      }
    } catch (err: any) {
      console.error("Checkout error:", err)
      alert(err.message || "Checkout failed")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted">Your cart is empty</p>
        <a href="/" className="btn-primary mt-4">Continue Shopping</a>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-foreground mb-6">Checkout</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-muted mb-2">Full Name</label>
            <input
              type="text"
              required
              className="input"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-muted mb-2">Email</label>
            <input
              type="email"
              required
              className="input"
              placeholder="john@example.com"
            />
          </div>
        </div>

        <div>
          <label className="block text-muted mb-2">Address</label>
          <textarea
            rows={3}
            required
            className="input w-full"
            placeholder="123 Main St, City, State, ZIP"
          /></textarea>
        </div>

        <div>
          <button
            type="submit"
            disabled={items.length === 0}
            className="btn-primary w-full py-3"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Processing..." : Pay with Stripe (${total.toFixed(2)})}
          </button>
        </form>
      </div>
    </form>
  )
}