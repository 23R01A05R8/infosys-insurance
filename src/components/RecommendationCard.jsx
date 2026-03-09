function RecommendationCard({policy,reason}){

return(

<div className="bg-purple-100 p-6 rounded-xl shadow">

<h2 className="text-lg font-bold text-purple-700">

{policy}

</h2>

<p className="text-gray-600 mt-2">

{reason}

</p>

</div>

)

}

export default RecommendationCard