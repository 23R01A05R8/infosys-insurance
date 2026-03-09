function Home() {

  return (

    <div className="w-full">

      <h1 className="text-4xl font-bold text-cyan-400 mb-8">
        Insurance Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-slate-900 border border-indigo-500 rounded-xl p-6 shadow-lg shadow-cyan-500/20">
          <p className="text-gray-400">Policies Available</p>
          <h2 className="text-3xl text-green-400 font-bold">24</h2>
        </div>

        <div className="bg-slate-900 border border-indigo-500 rounded-xl p-6 shadow-lg shadow-purple-500/20">
          <p className="text-gray-400">Recommendations</p>
          <h2 className="text-3xl text-purple-400 font-bold">6</h2>
        </div>

        <div className="bg-slate-900 border border-indigo-500 rounded-xl p-6 shadow-lg shadow-yellow-500/20">
          <p className="text-gray-400">Comparisons</p>
          <h2 className="text-3xl text-yellow-400 font-bold">12</h2>
        </div>

        <div className="bg-slate-900 border border-indigo-500 rounded-xl p-6 shadow-lg shadow-blue-500/20">
          <p className="text-gray-400">Users</p>
          <h2 className="text-3xl text-cyan-400 font-bold">120</h2>
        </div>

      </div>

    </div>

  )
}

export default Home