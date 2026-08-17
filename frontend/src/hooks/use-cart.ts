import { useContext } from "react"
import { useCartContext } from "../context/cart-context"

export const useCart = () => {
  const { items, total, addItem, removeItem, clearCart, isInCart } = useCartContext()

  return {
    items,
    total,
    addItem,
    removeItem,
    clearCart,
    isInCart,
  }
}