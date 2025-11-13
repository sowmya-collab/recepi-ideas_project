function RecipeCard({ recipe, onClick }) {
  return (
    <div
      onClick={onClick}
      className="recipe-card bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-scaleIn"
    >
      <div className="relative h-48 overflow-hidden recipe-image-container">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x200?text=No+Image'
          }}
        />
      </div>
      <div className="p-5 bg-gradient-to-b from-white to-orange-50/30">
        <h3 className="text-xl font-bold text-gray-800 line-clamp-2 mb-2">
          {recipe.strMeal}
        </h3>
        <button className="mt-2 text-orange-600 font-semibold hover:text-orange-700 flex items-center gap-1 transition-all duration-200 hover:gap-2">
          <span>View Recipe</span>
          <span>→</span>
        </button>
      </div>
    </div>
  )
}

export default RecipeCard

