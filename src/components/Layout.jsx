import Navbar from "./Navbar"

function Layout({ children }) {
  return (
    <div className="flex h-screen bg-gradient-to-br from-black via-slate-900 to-indigo-900 text-white">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-col flex-1">

        <Navbar />

        <main className="p-6 overflow-y-auto">
          {children}
        </main>

      </div>

    </div>
  )
}

export default Layout