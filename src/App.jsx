import React, { useEffect, useState } from 'react'
import RecipeCard from './RecipeCard'

export default function App() {
  const [recipe, setRecipe] = useState([])

  async function fetchHandler() {
    const response = await fetch("https://dummyjson.com/recipes")
    const data = await response.json();
    setRecipe(data.recipes)
  }

  useEffect(
    () => {
      fetchHandler()
    },
    []
  )
  return (
    <RecipeCard recipe={recipe} />
  )
}
