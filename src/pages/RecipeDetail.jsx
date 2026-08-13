import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import "./RecipeDetail.css"

export default function RecipeDetail() {
  const { id }                = useParams()
  const navigate              = useNavigate()
  const [meal, setMeal]       = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => res.json())
      .then((data) => {
        setMeal(data.meals[0])
        setLoading(false)
      })
  }, [id])

  if (loading) return <p className="status-msg">Loading recipe...</p>
  if (!meal)   return <p className="status-msg">Recipe not found.</p>

  const ingredients = []
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]
    const measure    = meal[`strMeasure${i}`]
    if (ingredient && ingredient.trim()) {
      ingredients.push(`${measure} ${ingredient}`)
    }
  }

  return (
    <div className="detail">
      <button className="btn-back" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="detail-header">
        <img src={meal.strMealThumb} alt={meal.strMeal} />
        <div className="detail-info">
          <h1>{meal.strMeal}</h1>
          <div className="detail-tags">
            <span className="tag-category">{meal.strCategory}</span>
            <span className="tag-area">{meal.strArea}</span>
          </div>
          {meal.strYoutube && (
            <a href={meal.strYoutube} target="_blank" rel="noreferrer" className="btn-youtube">
              Watch on YouTube
            </a>
          )}
        </div>
      </div>

      <div className="detail-body">
        <div className="ingredients-section">
          <h2>Ingredients</h2>
          <ul className="ingredients-list">
            {ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
        </div>

        <div className="instructions-section">
          <h2>Instructions</h2>
          <p>{meal.strInstructions}</p>
        </div>
      </div>
    </div>
  )
}