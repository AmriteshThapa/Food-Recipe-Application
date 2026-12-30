import { useSearchParams } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import recipes, { categories } from "../data/recipes";

function Recipes() {
  const [params, setParams] = useSearchParams();
  const selected = params.get("category") || "All";
  const shown = selected === "All" ? recipes : recipes.filter((r) => r.category === selected);

  return (
    <main className="popular">
      <h2>{selected} Recipes</h2>

      <div className="category-list filter">
        {["All", ...categories].map((c) => (
          <button
            key={c}
            className={c === selected ? "register-btn" : "login-btn"}
            onClick={() => setParams(c === "All" ? {} : { category: c })}
          >
            {c}
          </button>
        ))}
      </div>

      {shown.length === 0 && <p>No recipes in this category yet.</p>}

      <div className="recipe-grid">
        {shown.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </main>
  );
}

export default Recipes;