import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"

import Home from "./pages/Home"
import BrowsePolicies from "./pages/BrowsePolicies"
import ComparePolicies from "./pages/ComparePolicies"
import Preferences from "./pages/Preferences"
import Recommendations from "./pages/Recommendations"
import Login from "./pages/Login"
import Register from "./pages/Register"

function App() {
  return (

    <BrowserRouter>

      <div className="min-h-screen w-full bg-gradient-to-br from-black via-slate-900 to-indigo-900 text-white">

        <Navbar />

        <div className="w-full px-10 py-6">

          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/browse" element={<BrowsePolicies />} />

            <Route path="/compare" element={<ComparePolicies />} />

            <Route path="/preferences" element={<Preferences />} />

            <Route path="/recommendations" element={<Recommendations />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

          </Routes>

        </div>

      </div>

    </BrowserRouter>

  )
}

export default App