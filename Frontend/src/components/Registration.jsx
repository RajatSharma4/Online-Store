import React, { useState } from "react"

const Registration = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const changeHandler = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const submitHandler = (e) => {
    e.preventDefault()
    console.log("Registration Data:", formData)
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-sm p-6 border rounded-lg bg-white dark:bg-gray-800 shadow-sm">
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800 dark:text-gray-100">
          Registration
        </h2>

        <form onSubmit={submitHandler} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm text-gray-700 dark:text-gray-300">
              Name
            </label>
            <input
              value={formData.name}
              onChange={changeHandler}
              name="name"
              type="text"
              placeholder="Enter your name"
              className="w-full px-3 py-2 border rounded-md bg-transparent dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-700 dark:text-gray-300">
              Email
            </label>
            <input
              value={formData.email}
              onChange={changeHandler}
              name="email"
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 border rounded-md bg-transparent dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-700 dark:text-gray-300">
              Password
            </label>
            <input
              value={formData.password}
              onChange={changeHandler}
              name="password"
              type="password"
              placeholder="Enter your password"
              className="w-full px-3 py-2 border rounded-md bg-transparent dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm text-gray-700 dark:text-gray-300">
              Confirm Password
            </label>
            <input
              value={formData.confirmPassword}
              onChange={changeHandler}
              name="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              className="w-full px-3 py-2 border rounded-md bg-transparent dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition"
          >
            Registration
          </button>
        </form>
      </div>
    </div>
  )
}

export default Registration
