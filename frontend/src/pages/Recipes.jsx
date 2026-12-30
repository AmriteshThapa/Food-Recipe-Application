import RecipeCard from "../components/RecipeCard";
import recipes from "../data/recipes";

function Recipes() {
  return (
    <main className="popular">
      <h2>All Recipes</h2>
      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </main>
  );
}

export default Recipes;