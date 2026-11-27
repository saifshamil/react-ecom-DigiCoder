import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const correctEmail = "saifshamil141@gmail.com"
  const correctPassword = "1234"

  const handleSubmit = (event) => {
    event.preventDefault()

    if (email === correctEmail && password === correctPassword) {
      toast.success('Login Successfully...')
      setTimeout(() => {
        navigate("/Dashboard")
      }, 2000);
    } else {
      toast.error("Invalid email or password")
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-100 md:flex-row">
      <div className="relative min-h-64 flex-1 md:min-h-screen">
        <img
          src="/anton.jpg"
          alt="Admin dashboard workspace"
          className="h-full min-h-64 w-full object-cover md:min-h-screen"
        />
        <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/70 via-black/20 to-transparent p-8 text-white md:p-12">
          <h1 className="text-3xl font-bold md:text-5xl">Admin Panel</h1>
          <p className="mt-3 max-w-md text-base text-white/90 md:text-lg">
            Manage your dashboard and keep everything running smoothly.
          </p>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center p-6 md:min-h-screen">
        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-md flex-col gap-4 rounded-2xl border-2 bg-blue-400 p-6"
        >
          <h1 className="text-2xl font-semibold">Sign in</h1>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-2xl border-2 p-2"
            type="email"
            placeholder="Email"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-2xl border-2 p-2"
            type="password"
            placeholder="Password"
          />
          {error && <p className="text-sm text-red-700">{error}</p>}
          <input
            className="m-auto w-30 rounded-2xl bg-gray-500 p-2"
            type="submit"
            value="Submit"
          />
        </form>
      </div>
    </div>
  )
}

export default Login
