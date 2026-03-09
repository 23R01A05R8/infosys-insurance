import { policies } from "../data/policies"

function ComparePolicies() {

  return (

    <div className="w-full">

      <h1 className="text-3xl font-bold text-cyan-400 mb-8">
        Compare Policies
      </h1>

      <div className="overflow-x-auto">

        <table className="min-w-full bg-slate-900 border border-indigo-500 rounded-xl">

          <thead className="bg-indigo-600 text-white">

            <tr>
              <th className="p-4">Policy</th>
              <th className="p-4">Premium</th>
              <th className="p-4">Coverage</th>
            </tr>

          </thead>

          <tbody>

            {policies.map((p) => (

              <tr key={p.id} className="text-center border-b border-gray-700 hover:bg-slate-800">

                <td className="p-4 text-cyan-400">{p.name}</td>

                <td className="p-4 text-green-400">₹{p.premium}</td>

                <td className="p-4 text-yellow-400">{p.coverage}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  )
}

export default ComparePolicies