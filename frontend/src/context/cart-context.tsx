import { createContext, useContext, useState, useEffect, ReactNode } from "react"

interface CartItem {
  productId: string
  productName: string
  price: number
  quantity: number
  image?: string
}

interface CartContextType {
  items: CartItem[]
  total: number
  addItem: (product: { id: string; name: string; price: number; image?: string }, quantity?: number) => void
  removeItem: (productId: string) => void
  clearCart: () => void
  isInCart: (productId: string) => boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

// CartProvider component
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([])

  // Load cart from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("cart-items")
    if (saved) setItems(JSON.parse(saved))
  }, [])

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem("cart-items", JSON.stringify(items))
  }, [items])

  const addItem = (product: { id: string; name: string; price: number; image?: string }, quantity = 1) => {
    const existing = items.find((i) => i.productId === product.id)
    if (existing) {
      setItems(
        items.map((i) =>
          i.productId === existing.productId ? { ...i, quantity: i.quantity + quantity } : i
        )
      )
    } else {
      setItems([...items, { ...product, quantity }])
    }
  }

  const removeItem = (productId: string) => {
    setItems(items.filter((i) => i.productId !== productId))
  }

  const clearCart = () => setItems([])

  const isInCart = (productId: string) => items.some((i) => i.productId === productId)

  const cartTotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <CartContext.Provider value={{ items, total: cartTotal, addItem, removeItem, clearCart, isInCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCartContext = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCartContext must be used within CartProvider")
  }
  return context
}