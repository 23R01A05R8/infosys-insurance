import { useState } from "react"

function PremiumCalculator() {

  const [age, setAge] = useState("")
  const [result, setResult] = useState(null)

  function calculate() {

    let premium = age * 120

    setResult(premium)

  }

  return (

    <div className="bg-gradient-to-r from-yellow-200 to-orange-200 p-8 rounded-xl shadow-lg">

      <h2 className="text-xl font-bold mb-4">
        Premium Calculator
      </h2>

      <input
        type="number"
        placeholder="Enter your age"
        className="border p-3 rounded mr-4"
        onChange={(e) => setAge(e.target.value)}
      />

      <button
        onClick={calculate}
        className="bg-orange-500 text-white px-5 py-3 rounded-lg"
      >
        Calculate
      </button>

      {result && (
        <p className="mt-4 text-lg font-semibold">
          Estimated Premium: ₹{result}
        </p>
      )}

    </div>

  )
}

export default PremiumCalculator