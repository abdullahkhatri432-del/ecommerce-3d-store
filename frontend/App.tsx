import { Navigate, Outlet, useLocation } from "react-router-dom"
import { CartProvider } from "./src/context/cart-context"

export default function App() {
  const location = useLocation()

  // If on auth pages, render them directly
  if (location.pathname === "/login" || location.pathname === "/register") {
    return <Outlet />
  }

  // If not authenticated, redirect to login
  // Note: CartProvider user state would normally be checked here
  // For now, render the cart-protected content
  return (
    <CartProvider>
      <Outlet />
    </CartProvider>
  )
}