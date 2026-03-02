export default function Profile() {
  return (
    <div className="min-h-screen bg-gradient-to-r
    from-purple-600 via-pink-500 to-red-500 p-6">

      <div className="max-w-4xl mx-auto bg-white
      rounded-3xl shadow-xl p-8">

        <h1 className="text-3xl font-bold text-purple-700 mb-6">
          User Profile 👤
        </h1>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="card">
            <h2>Name</h2>
            <p>Vikas</p>
          </div>

          <div className="card">
            <h2>Email</h2>
            <p>vikas@email.com</p>
          </div>

        </div>

        <button className="mt-8 px-6 py-3
        bg-gradient-to-r from-purple-600 to-pink-500
        text-white rounded-xl hover:scale-105 transition">
          Logout
        </button>
      </div>
    </div>
  );
}