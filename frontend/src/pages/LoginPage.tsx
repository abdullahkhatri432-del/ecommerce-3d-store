import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/auth-context"

export const LoginPage = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await login(email, password)
      navigate("/shop")
    } catch (err: any) {
      setError(err.message || "Login failed")
    }
  }

  return (
    <div className="max-w-md mx-auto p-8">
      <h2 className="text-2xl font-bold text-foreground mb-6">Sign In</h2>

      {error && (
        <div className="mb-4 p-3 rounded bg-destructive text-white">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-muted mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="input"
            placeholder="john@example.com"
          />
        </div>

        <div>
          <label className="block text-muted mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="input"
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          className="btn-primary w-full py-3"
          disabled={!email || !password}
        >
          Sign In
        </button>

        <p className="mt-4 text-sm text-center">
          Don't have an account? <a href="/register" className="text-primary hover:text-accent">Register</a>
        </button>
      </form>
    </div>
  )
}