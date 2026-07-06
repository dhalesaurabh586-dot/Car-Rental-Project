import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const Login = () => {

  const {
    setShowLogin,
    axios,
    setToken,
    navigate
  } = useAppContext()

  const [state, setState] = useState("login")

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  // Submit Handler
  const onSubmitHandler = async (event) => {

    event.preventDefault()

    try {

      const { data } = await axios.post(
        `/api/users/${state}`,
        {
          name,
          email,
          password
        }
      )

      if (data.success) {

        // Save Token
        setToken(data.token)

        localStorage.setItem(
          'token',
          data.token
        )

        // Close Modal
        setShowLogin(false)

        // Clear Inputs
        setName("")
        setEmail("")
        setPassword("")

        // Success Message
        toast.success(
          state === "login"
            ? "Login successful"
            : "Account created successfully"
        )

        // Redirect
        navigate('/')

      } else {

        toast.error(data.message)

      }

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        error.message
      )

    }

  }

  return (

    <div
      onClick={() => setShowLogin(false)}
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4'
    >

      <form
        onSubmit={onSubmitHandler}
        onClick={(e) => e.stopPropagation()}
        className='w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl px-8 py-6 text-center'
      >

        {/* Heading */}
        <h1 className='text-white text-3xl font-semibold mt-2'>

          {state === "login"
            ? "Login"
            : "Sign Up"}

        </h1>

        <p className='text-gray-400 text-sm mt-2'>
          Please sign in to continue
        </p>

        {/* Name */}
        {state !== "login" && (

          <div className='flex items-center mt-6 w-full bg-gray-800 border border-gray-700 h-12 rounded-full px-5'>

            <input
              type="text"
              placeholder='Name'
              autoComplete='off'
              className='w-full bg-transparent text-white outline-none'
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              required
            />

          </div>

        )}

        {/* Email */}
        <div className='flex items-center mt-4 w-full bg-gray-800 border border-gray-700 h-12 rounded-full px-5'>

          <input
            type="email"
            placeholder='Email'
            autoComplete='off'
            className='w-full bg-transparent text-white outline-none'
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

        </div>

        {/* Password */}
        <div className='flex items-center mt-4 w-full bg-gray-800 border border-gray-700 h-12 rounded-full px-5'>

          <input
            type="password"
            placeholder='Password'
            autoComplete='off'
            className='w-full bg-transparent text-white outline-none'
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

        </div>

        {/* Forgot */}
        <div className='mt-4 text-left'>

          <button
            type='button'
            className='text-sm text-primary hover:underline'
          >
            Forgot password?
          </button>

        </div>

        {/* Submit */}
        <button
          type='submit'
          className='mt-4 w-full h-11 rounded-full text-white bg-primary hover:bg-blue-700 transition-all'
        >

          {state === "login"
            ? "Login"
            : "Sign Up"}

        </button>

        {/* Toggle */}
        <p
          onClick={() =>
            setState(
              prev =>
                prev === "login"
                  ? "register"
                  : "login"
            )
          }
          className='text-gray-400 text-sm mt-5 cursor-pointer'
        >

          {state === "login"
            ? "Don't have an account?"
            : "Already have an account?"}

          <span className='text-primary ml-1 hover:underline'>
            Click here
          </span>

        </p>

      </form>

    </div>

  )
}

export default Login