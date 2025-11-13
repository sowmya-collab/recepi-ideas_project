function RecipeDetails({ recipe, onClose }) {
  const ingredients = []
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`]
    const measure = recipe[`strMeasure${i}`]
    if (ingredient && ingredient.trim()) {
      ingredients.push({ ingredient, measure })
    }
  }

  return (
    <div className="modal-backdrop fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 overflow-y-auto backdrop-blur-sm">
      <div className="modal-content bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scaleIn">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-orange-50 to-yellow-50 border-b border-orange-200 px-6 py-5 flex justify-between items-center">
          <h2 className="text-3xl font-bold gradient-text">{recipe.strMeal}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full w-10 h-10 flex items-center justify-center text-3xl leading-none transition-all duration-200"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Image and Category */}
          <div className="mb-6">
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="w-full h-64 object-cover rounded-lg"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/600x400?text=No+Image'
              }}
            />
            {(recipe.strCategory || recipe.strArea) && (
              <div className="mt-4 flex gap-3">
                {recipe.strCategory && (
                  <span className="category-badge bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                    📍 {recipe.strCategory}
                  </span>
                )}
                {recipe.strArea && (
                  <span className="category-badge bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                    🌍 {recipe.strArea}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Ingredients */}
          <div className="mb-6">
            <h3 className="text-2xl font-bold gradient-text mb-4 flex items-center gap-2">
              <span>🥄</span> Ingredients
            </h3>
            <div className="bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-50 rounded-xl p-5 shadow-inner border border-orange-100">
              <ul className="space-y-3">
                {ingredients.map((item, index) => (
                  <li key={index} className="flex items-start group">
                    <span className="text-orange-600 mr-3 text-xl animate-pulse-slow">✓</span>
                    <span className="text-gray-800 font-medium group-hover:text-orange-700 transition-colors duration-200">
                      {item.measure ? `${item.measure} ` : ''}
                      {item.ingredient}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Instructions */}
          {recipe.strInstructions && (
            <div className="mb-6">
              <h3 className="text-2xl font-bold gradient-text mb-4 flex items-center gap-2">
                <span>📝</span> Instructions
              </h3>
              <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-50 rounded-xl p-6 shadow-inner border border-blue-100">
                <div className="prose max-w-none">
                  <div className="text-gray-800 whitespace-pre-line leading-relaxed font-medium">
                    {recipe.strInstructions}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* YouTube Link */}
          {recipe.strYoutube && (
            <div className="mt-8 flex justify-center">
              <a
                href={recipe.strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="youtube-button inline-flex items-center px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-2xl hover:from-red-700 hover:to-red-800 transition-all duration-300 transform hover:scale-105"
              >
                <svg
                  className="w-7 h-7 mr-3"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                </svg>
                Watch on YouTube
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default RecipeDetails

