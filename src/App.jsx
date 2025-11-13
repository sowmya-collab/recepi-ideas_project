import { useState } from 'react'
import RecipeFinder from './components/RecipeFinder'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-orange-600 mb-2">
            👨‍🍳 Recipe Ideas
          </h1>
          <p className="text-gray-600 text-lg">
            Discover delicious recipes with whatever ingredients you have
          </p>
        </header>
        <RecipeFinder />
      </div>
    </div>
  )
}

export default App


