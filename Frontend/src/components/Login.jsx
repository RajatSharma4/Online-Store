
import React, { useState } from "react"
import {email, z} from "zod"
import { Link } from "react-router-dom";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6,"password must be have a 6 character")
});

const Login = () => {

  // const[email, setEmail] = useState("")
  // const[password, setPassword] = useState("")

  const[formData, setFormData] = useState({
    email:"",
    password:""
  })

  const[error, setError] = useState({})

  const changeHandler = (e) => {
    const name = e.target.name
    const value = e.target.value
      setFormData({...formData, [name]:value})
  }

  const submitHandler = (e) => {
    e.preventDefault()
    const result = loginSchema.safeParse(formData)

    if(!result.success){
       const errorField = result.error.flatten().fieldErrors
      setError(errorField) 
      return;
    }
  }
  console.log(error);
  

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-sm p-6 border rounded-lg bg-white dark:bg-gray-800 shadow-sm">
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800 dark:text-gray-100">
          Login
        </h2>

        <form onSubmit={submitHandler} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm text-gray-700 dark:text-gray-300">
              Email
            </label>
            <input
              value={formData.email}
              onChange={changeHandler}
              name="email"
              // type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 border rounded-md bg-transparent dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <span className="text-xs text-red-600">{error && error.email}</span>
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
            <span className="text-xs text-red-600">{error && error.password}</span>

          </div>

          <p className="text-white">Don't have a account <Link className="text-gray-400" to="/register" > <u>Register here</u> </Link> </p>

          {/* Button */}
          <button
           
            type="submit"
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
