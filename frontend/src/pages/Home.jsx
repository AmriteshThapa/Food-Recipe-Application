import RecipeCard from "../components/RecipeCard";
import recipes from "../data/recipes";

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <h1>Find your next favourite recipe</h1>
        <p>Explore easy recipes for every meal of the day.</p>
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