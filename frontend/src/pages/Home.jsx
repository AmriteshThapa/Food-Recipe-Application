import { Link } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import recipes, { categories } from "../data/recipes";

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <h1>Find your next favourite recipe</h1>
        <p>Explore easy recipes for every meal of the day.</p>
      </section>

      <section className="categories">
        <h2>Categories</h2>
        <div className="category-list">
          {categories.map((c) => (
            <Link key={c} to={`/recipes?category=${c}`} className="category-card">{c}</Link>
          ))}
        </div>
      </section>

      <section className="popular">
        <h2>Popular Recipes</h2>
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;