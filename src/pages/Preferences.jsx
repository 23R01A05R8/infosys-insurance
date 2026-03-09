function Preferences(){

return(

<div className="max-w-xl mx-auto p-8">

<h1 className="text-2xl font-bold mb-6">
Enter Your Preferences
</h1>

<form className="space-y-4">

<input
type="number"
placeholder="Age"
className="w-full border p-3 rounded"
/>

<select className="w-full border p-3 rounded">

<option>Select Coverage</option>
<option>5 Lakhs</option>
<option>10 Lakhs</option>
<option>15 Lakhs</option>

</select>

<select className="w-full border p-3 rounded">

<option>Risk Level</option>
<option>Low</option>
<option>Medium</option>
<option>High</option>

</select>

<button className="bg-purple-500 text-white px-6 py-2 rounded">

Get Recommendations

</button>

</form>

</div>

)

}

export default Preferences