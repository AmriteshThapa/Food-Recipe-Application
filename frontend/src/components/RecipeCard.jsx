import { Link } from "react-router-dom";

function RecipeCard({ recipe }) {
  return (
    <Link to={`/recipes/${recipe.id}`} className="recipe-link">
      <div className="recipe-card">
        <img src={recipe.image} alt={recipe.title} />
        <h3>{recipe.title}</h3>
        <p>{recipe.description}</p>
        <span>{recipe.category} · {recipe.prepTime + recipe.cookTime} mins</span>
      </div>
    </Link>
  );
}

export default RecipeCard;