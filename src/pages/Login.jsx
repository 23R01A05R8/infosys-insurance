import { Link, useNavigate } from "react-router-dom"

function Login() {

  const navigate = useNavigate()

  function handleLogin(){

    navigate("/home")

  }

  return (

    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-200 to-purple-200">

      <div className="bg-white p-8 rounded-xl shadow-lg w-96">

        <h2 className="text-2xl font-bold text-center mb-6">
          Login
        </h2>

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

        <button
          onClick={handleLogin}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
        >
          Login
        </button>

        <p className="text-center mt-4">

          Don't have an account?

          <Link to="/register" className="text-indigo-600 ml-1 font-medium">
            Register
          </Link>

        </p>

      </div>

    </div>

  )
}

export default Login