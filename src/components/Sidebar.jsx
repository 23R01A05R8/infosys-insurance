import { Link } from "react-router-dom"
import { FaHome, FaList, FaChartBar, FaUser } from "react-icons/fa"

function Sidebar() {
  return (
    <div className="w-64 bg-black border-r border-indigo-500 p-5">

      <h1 className="text-2xl font-bold text-cyan-400 mb-10">
        InsuranceAI
      </h1>

      <nav className="flex flex-col space-y-6 text-gray-300">

        <Link className="flex items-center gap-3 hover:text-cyan-400" to="/home">
          <FaHome /> Home
        </Link>

        <Link className="flex items-center gap-3 hover:text-cyan-400" to="/browse">
          <FaList /> Policies
        </Link>

        <Link className="flex items-center gap-3 hover:text-cyan-400" to="/compare">
          <FaChartBar /> Compare
        </Link>

        <Link className="flex items-center gap-3 hover:text-cyan-400" to="/preferences">
          <FaUser /> Preferences
        </Link>

      </nav>
    </div>
  )
}

export default Sidebar