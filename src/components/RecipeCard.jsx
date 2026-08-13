import {Link} from "react-router-dom"
import "./RecipeCard.css"

export default function recipeCard({meal}) {
    return (
        <Link to={`/recipe/${meal.idMeal}`} className="recipe-card">
            <img src={meal.strMealThumb} alt={meal.strMeal}/>
            <div className="recipe-card-body">
             <h3>{meal.strMeal}</h3>
             <div className="recipe-card-footer">
                <span className="recipe-category">{MediaQueryList.strCategory}</span>
                <span className="recipe-area">{meal.strArea}</span>
             </div>
            </div>
        </Link>
    )
}