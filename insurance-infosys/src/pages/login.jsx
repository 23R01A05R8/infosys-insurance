import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  return (
    <div className="min-h-screen flex items-center justify-center
    bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-4">

      <div className="w-full max-w-md bg-white/20 backdrop-blur-xl
      rounded-3xl shadow-2xl p-8 text-white">

        <h1 className="text-3xl font-bold text-center mb-6">
          Welcome Back 👋
        </h1>

        <form className="space-y-5">

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-xl bg-white/30
            placeholder-white focus:outline-none
            focus:ring-2 focus:ring-white"
            onChange={(e)=>setForm({...form,email:e.target.value})}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-xl bg-white/30
            placeholder-white focus:outline-none
            focus:ring-2 focus:ring-white"
            onChange={(e)=>setForm({...form,password:e.target.value})}
          />

          <button className="w-full py-3 rounded-xl
          bg-white text-purple-700 font-semibold
          hover:scale-105 transition duration-300">
            Login
          </button>
        </form>

        <p className="text-center mt-6">
          New user?{" "}
          <Link to="/register" className="underline font-semibold">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}