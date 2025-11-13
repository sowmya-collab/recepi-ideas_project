import { useState } from 'react'
import RecipeCard from './RecipeCard'
import RecipeDetails from './RecipeDetails'

function RecipeFinder() {
  const [ingredient, setIngredient] = useState('')
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedRecipe, setSelectedRecipe] = useState(null)
  const [searchedIngredients, setSearchedIngredients] = useState([])

  const handleSearch = async (e) => {
    e.preventDefault()
    
    if (!ingredient.trim()) {
      setError('Please enter an ingredient')
      return
    }

    setLoading(true)
    setError('')
    setRecipes([])

    try {
      // Split by comma and fetch recipes for each ingredient
      const ingredients = ingredient.split(',').map(i => i.trim()).filter(i => i)
      setSearchedIngredients(ingredients)
      
      // Fetch recipes for first ingredient to get matches
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(ingredients[0])}`
      )
      const data = await response.json()

      if (data.meals) {
        // If multiple ingredients, filter recipes that contain all ingredients
        let filteredRecipes = data.meals
        
        if (ingredients.length > 1) {
          // Fetch each recipe's details to check ingredients
          const recipePromises = data.meals.map(meal => 
            fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`)
              .then(res => res.json())
              .then(data => data.meals[0])
          )
          
          const recipeDetails = await Promise.all(recipePromises)
          
          // Filter recipes that contain ALL entered ingredients
          const matchingRecipes = recipeDetails.filter(recipe => {
            const recipeIngredients = []
            for (let i = 1; i <= 20; i++) {
              const ing = recipe[`strIngredient${i}`]
              if (ing) recipeIngredients.push(ing.toLowerCase())
            }
            
            // Check if recipe contains all entered ingredients
            return ingredients.every(ing => 
              recipeIngredients.some(recipeIng => 
                recipeIng.includes(ing.toLowerCase())
              )
            )
          })
          
          // Map back to simple format with idMeal, strMeal, strMealThumb
          filteredRecipes = matchingRecipes.map(recipe => ({
            idMeal: recipe.idMeal,
            strMeal: recipe.strMeal,
            strMealThumb: recipe.strMealThumb
          }))
        }
        
        setRecipes(filteredRecipes)
        
        if (filteredRecipes.length === 0) {
          setError(`No recipes found matching all ingredients: "${ingredients.join('", "')}". Try different ingredients!`)
        }
      } else {
        setError(`No recipes found for "${ingredients[0]}". Try another ingredient!`)
      }
    } catch (err) {
      setError('Failed to fetch recipes. Please check your connection and try again.')
      console.error('Error fetching recipes:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleRecipeClick = async (recipeId) => {
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`
      )
      const data = await response.json()
      
      if (data.meals && data.meals[0]) {
        setSelectedRecipe(data.meals[0])
      }
    } catch (err) {
      console.error('Error fetching recipe details:', err)
    }
  }

  const closeRecipeDetails = () => {
    setSelectedRecipe(null)
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Search Form */}
      <form onSubmit={handleSearch} className="mb-8">
        <div className="mb-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Enter ingredients you have (separate multiple with commas):
          </label>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={ingredient}
            onChange={(e) => setIngredient(e.target.value)}
            placeholder="e.g., chicken, egg, pasta"
            className="flex-1 px-4 py-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-lg"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
        <p className="mt-2 text-sm text-gray-600">
          💡 Tip: Enter multiple ingredients like "chicken, onion, garlic" to find recipes using all of them
        </p>
      </form>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
          <p className="mt-4 text-gray-600">Searching for recipes...</p>
        </div>
      )}

      {/* Recipes Grid */}
      {recipes.length > 0 && (
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Found {recipes.length} recipe{recipes.length !== 1 ? 's' : ''}
            </h2>
            {searchedIngredients.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-gray-600 font-medium">Using:</span>
                {searchedIngredients.map((ing, index) => (
                  <span
                    key={index}
                    className="ingredient-pill"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.idMeal}
                recipe={recipe}
                onClick={() => handleRecipeClick(recipe.idMeal)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Recipe Details Modal */}
      {selectedRecipe && (
        <RecipeDetails recipe={selectedRecipe} onClose={closeRecipeDetails} />
      )}
    </div>
  )
}

export default RecipeFinder

