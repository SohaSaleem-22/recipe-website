import { useState, useEffect } from "react"
import SearchBar from "../components/SearchBar"
import RecipeCard from "../components/RecipeCard"
import "./Home.css"

export default function Home() {
    const [query, setQuery] = useState("chicken")
    const [meals, setMeals] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)


    useEffect(() => {
        if (!query.trim()) return
        setLoading(true)
        setError(null)
        
        fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
        .then((res) => res.json())
        .then((data) => {
            setMeals(data.meals || [])
            setLoading(false)
        })
        .catch(() => {
            setError("Something went wrong. Please try again.")
            setLoading(false)
        })
    }, [query])

    return (
        <div className="home">
            <div className="home-header">
                <h1>Find Your Next Recipe</h1>
                <p>Search from thousands of recipes around the world</p>
            </div>

            <SearchBar query={query} onChange={setQuery}/>

            {loading && <p className="status-msg">Loading recipes...</p>}
            {error && <p className="status-msg error">{error}</p>}

            {!loading && meals.length === 0 && (
                <p className="status-msg">No recipes found for "{query}"</p>
            )}

            <div className="recipes-grid">
                {meals.map((meal) => (
                    <RecipeCard key={meal.idMeal} meal={meal}/>
                ))}

            </div>
        </div>
    )
}