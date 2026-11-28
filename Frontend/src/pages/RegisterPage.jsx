
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const RegisterPage = () => {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleRegister = (e) => {
    e.preventDefault()

    console.log({ name, email, password })
  }

  const handleLogin = ()=>{
    navigate("/login")
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4 sm:p-6">

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 bg-[#111] border border-gray-800 rounded-2xl overflow-hidden shadow-2xl">

        {/* LEFT SIDE - IMAGE */}
        <div className="relative min-h-[250px] md:min-h-[650px]">

          <img
            src="https://www.acethehimalaya.com/wp-content/uploads/2025/09/why-you-shouldnt-go-trekking-in-nepal.jpg"
            alt="Beautiful Himalayan mountains"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

          <div className="absolute bottom-0 left-0 p-6 sm:p-10">

            <p className="text-blue-400 font-semibold tracking-widest text-sm uppercase">
              Explore Nepal
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold mt-3">
              Your Next Adventure Starts Here.
            </h1>

            <p className="text-gray-300 mt-4 text-sm sm:text-base max-w-md">
              Discover beautiful destinations, explore new places,
              and create unforgettable memories.
            </p>

          </div>
        </div>


        {/* RIGHT SIDE - FORM */}
        <div className="flex items-center justify-center p-6 sm:p-10 md:p-12">

          <form
            onSubmit={handleRegister}
            className="w-full max-w-md flex flex-col gap-5"
          >

            <div className="mb-2">
              <p className="text-blue-400 font-semibold text-sm tracking-wider">
                GET STARTED
              </p>

              <h2 className="text-3xl font-bold mt-2">
                Create Account
              </h2>

              <p className="text-gray-400 mt-2 text-sm">
                Join us and start your journey today.
              </p>
            </div>


            {/* NAME */}
            <div className="flex flex-col gap-2">
              <label className="text-gray-300 text-sm font-medium">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg bg-[#1c1c1c] border border-gray-700 text-white placeholder-gray-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              />
            </div>


            {/* EMAIL */}
            <div className="flex flex-col gap-2">
              <label className="text-gray-300 text-sm font-medium">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg bg-[#1c1c1c] border border-gray-700 text-white placeholder-gray-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              />
            </div>


            {/* PASSWORD */}
            <div className="flex flex-col gap-2">
              <label className="text-gray-300 text-sm font-medium">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-4 py-3 rounded-lg bg-[#1c1c1c] border border-gray-700 text-white placeholder-gray-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              />
            </div>


            {/* REGISTER BUTTON */}
            <button
              type="submit"
              className="w-full py-3 bg-white hover:bg-[#333] text-black font-semibold rounded-lg transition duration-300 hover:cursor-pointer active:scale-95"
            >
              Create Account
            </button>


            {/* LOGIN LINK */}
            <p className="text-center text-sm text-gray-400 flex justify-center">
              Already have an account?

              <div className="text-white font-semibold hover:text-gray-400 hover:cursor-pointer"
              onClick={handleLogin}
              >
                Login Here
              </div>
            </p>

          </form>
        </div>

      </div>
    </div>
  )
}

export default RegisterPage
