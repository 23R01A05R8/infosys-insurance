import { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {
  const [form,setForm]=useState({name:"",email:"",password:""});

  return (
    <div className="min-h-screen flex items-center justify-center
    bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 p-4">

      <div className="bg-white/20 backdrop-blur-xl
      p-8 rounded-3xl shadow-2xl w-full max-w-md text-white">

        <h1 className="text-3xl font-bold text-center mb-6">
          Create Account 🚀
        </h1>

        <form className="space-y-4">

          <input placeholder="Name"
            className="inputStyle"
            onChange={(e)=>setForm({...form,name:e.target.value})}/>

          <input placeholder="Email"
            className="inputStyle"
            onChange={(e)=>setForm({...form,email:e.target.value})}/>

          <input type="password" placeholder="Password"
            className="inputStyle"
            onChange={(e)=>setForm({...form,password:e.target.value})}/>

          <button className="btnStyle">
            Register
          </button>
        </form>

        <p className="text-center mt-5">
          Already have account?{" "}
          <Link to="/" className="underline">Login</Link>
        </p>
      </div>
    </div>
  );
}