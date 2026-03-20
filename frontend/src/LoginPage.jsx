import React, { useState } from 'react'

export default function LoginPage() {
  const [message, setMessage] = useState("")
  const [isPending, setIsPending] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setIsPending(true)

    const formData = new FormData(e.target)
    const json = Object.fromEntries(formData)

    try {
      const response = await fetch('http://127.0.0.1:8000/login/', {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(json)
      })

      const data = await response.json()
      setMessage(data.message || "Login Failed")

    } catch (error) {
      setMessage("Server Error")
    }

    setIsPending(false)
  }

  return (
    <div className="bg-gray-50 text-gray-800">

      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-700">JobPortal</div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-10">

        <section className="hidden md:block">
          <h1 className="text-3xl font-bold leading-snug">
            Find your dream job now
          </h1>
        </section>

        <section>
          <h1 className="text-2xl font-bold text-blue-700 text-center">
            JobPortal
          </h1>

          <p className="text-sm text-gray-500 text-center mt-1">
            Login to your account
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Username
              </label>
              <input
                type="text"
                name="username"
                required
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                name="password"
                required
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
              />
            </div>

            <button
              disabled={isPending}
              type="submit"
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2.5 rounded"
            >
              {isPending ? 'Logging in...' : 'Login'}
            </button>

            <p className="text-center text-sm text-gray-600">{message}</p>
          </form>
        </section>

      </main>

      <footer className="border-t bg-white">
        <div className="max-w-7xl mx-auto px-6 py-6 text-sm text-gray-500 text-center">
          © 2026 JobPortal.com | All rights reserved
        </div>
      </footer>

    </div>
  )
}