import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/auth-context"

export const RegisterPage = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()
  const { register } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await register(email, password, name)
      navigate("/shop")
    } catch (err: any) {
      setError(err.message || "Registration failed")
    }
  }

  return (
    <div className="max-w-md mx-auto p-8">
      <h2 className="text-2xl font-bold text-foreground mb-6">Sign Up</h2>

      {error && (
        <div className="mb-4 p-3 rounded bg-destructive text-white">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-muted mb-2">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="input"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label className="block text-muted mb-2">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
            className="input"
            placeholder="john@example.com"
          />
        </div>

        <div>
          <label className="block text-muted mb-2">Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            required
            className="input"
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          className="btn-primary w-full py-3"
          disabled={!name || !email || !password}
        >
          Create Account
        </button>

        <p className="mt-4 text-sm text-center">
          Already have an account? <a href="/login" className="text-primary hover:text-accent">Sign In</a>
        </p>
      </form>
    </div>
  )
}