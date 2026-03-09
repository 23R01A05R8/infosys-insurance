import { policies } from "../data/policies"
import PolicyCard from "../components/PolicyCard"

function BrowsePolicies() {

  return (

    <div className="w-full">

      <h1 className="text-3xl font-bold text-cyan-400 mb-8">
        Browse Insurance Policies
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        {policies.map((p) => (
          <PolicyCard key={p.id} {...p} />
        ))}

      </div>

    </div>

  )
}

export default BrowsePolicies