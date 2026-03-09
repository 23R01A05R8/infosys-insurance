function PolicyCard({ name, premium, coverage }) {

  return (

    <div className="bg-slate-900 border border-indigo-500 rounded-xl p-6 shadow-lg hover:shadow-cyan-500/40 hover:scale-105 transition">

      <h2 className="text-xl font-bold text-cyan-400">
        {name}
      </h2>

      <p className="mt-3 text-gray-300">
        Premium: <span className="text-green-400">₹{premium}</span>
      </p>

      <p className="text-gray-300">
        Coverage: <span className="text-yellow-400">{coverage}</span>
      </p>

      <button className="mt-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-black px-4 py-2 rounded-lg hover:opacity-80">
        View Policy
      </button>

    </div>

  )
}

export default PolicyCard