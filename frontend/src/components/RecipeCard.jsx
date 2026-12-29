function RecipeCard({ recipe }) {
  return (
    <div className="recipe-card">
      <img src={recipe.image} alt={recipe.title} />
      <h3>{recipe.title}</h3>
      <p>{recipe.description}</p>
      <span>{recipe.category} · {recipe.cookTime} mins</span>
    </div>
  );
}

export default RecipeCard;