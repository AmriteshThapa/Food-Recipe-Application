import { useParams, Link } from "react-router-dom";
import recipes from "../data/recipes";

function RecipeDetails() {
  const { id } = useParams();
  const recipe = recipes.find((item) => item.id === Number(id));

  if (!recipe) {
    return <p className="popular">Recipe not found.</p>;
  }

  return (
    <main className="details">
      <Link to="/recipes">← Back to recipes</Link>
      <img src={recipe.image} alt={recipe.title} />
      <h2>{recipe.title}</h2>
      <p>{recipe.description}</p>
      <p>Prep: {recipe.prepTime} mins · Cook: {recipe.cookTime} mins</p>

      <h3>Ingredients</h3>
      <ul>
        {recipe.ingredients.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h3>Instructions</h3>
      <ol>
        {recipe.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </main>
  );
}

export default RecipeDetails;