import { Link } from "react-router-dom"

function Navbar() {

  return (

    <nav className="w-full bg-black border-b border-cyan-500 shadow-lg shadow-cyan-500/20">

      <div className="w-full flex justify-between items-center px-10 py-4">

        <h1 className="text-2xl font-bold tracking-wide text-cyan-400">
          InsuranceAssist
        </h1>

        <div className="flex items-center space-x-8 text-gray-300 font-medium">

          <Link className="hover:text-cyan-400 transition" to="/">Home</Link>

          <Link className="hover:text-cyan-400 transition" to="/browse">Browse</Link>

          <Link className="hover:text-cyan-400 transition" to="/compare">Compare</Link>

          <Link className="hover:text-cyan-400 transition" to="/preferences">Preferences</Link>

          <Link className="hover:text-cyan-400 transition" to="/recommendations">Recommendations</Link>

          <Link
            className="bg-cyan-500 text-black px-4 py-1 rounded-lg hover:bg-cyan-400 transition"
            to="/login"
          >
            Login
          </Link>

        </div>

      </div>

    </nav>

  )
}

export default Navbar