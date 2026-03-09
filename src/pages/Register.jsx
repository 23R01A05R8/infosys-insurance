import { Link } from "react-router-dom"

function Register() {

  return (

    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-black via-slate-900 to-indigo-900">

      <div className="bg-slate-900 border border-indigo-500 p-8 rounded-xl shadow-xl w-96">

        <h2 className="text-2xl font-bold text-center mb-6">
          Create Account
        </h2>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full border p-3 mb-4 rounded"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 mb-4 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 mb-4 rounded"
        />

        <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-black py-2 rounded-lg hover:opacity-90">
          Register
        </button>

        <p className="text-center mt-4">

          Already have an account?

          <Link to="/login" className="text-purple-600 ml-1 font-medium">
            Login
          </Link>

        </p>

      </div>

    </div>

  )
}

export default Register