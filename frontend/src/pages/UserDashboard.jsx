import { useState } from "react";
import RecipeCard from "../components/RecipeCard";
import recipes from "../data/recipes";

function UserDashboard({ user, onUpdate }) {
  const [name, setName] = useState(user.name);
  const [diet, setDiet] = useState(user.diet);
  const [message, setMessage] = useState("");

  function handleSave(e) {
    e.preventDefault();
    onUpdate({ ...user, name, diet });
    setMessage("Profile saved");
  }

  return (
    <main className="dashboard">
      <h2>Welcome, {user.name}</h2>

      <section className="panel">
        <h3>My Profile</h3>
        <p>{user.email}</p>
        <form onSubmit={handleSave}>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
          <select value={diet} onChange={(e) => setDiet(e.target.value)}>
            <option>Vegetarian</option>
            <option>Vegan</option>
            <option>Gluten-free</option>
            <option>No preference</option>
          </select>
          <button type="submit" className="register-btn">Save</button>
        </form>
        <p>{message}</p>
      </section>

      <h3>Recipes for you</h3>
      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </main>
  );
}

export default UserDashboard;