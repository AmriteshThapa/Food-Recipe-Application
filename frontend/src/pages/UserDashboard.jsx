import { useState } from "react";
import RecipeCard from "../components/RecipeCard";
import recipes from "../data/recipes";

function UserDashboard({ user, onUpdate }) {
  const [name, setName] = useState(user.name);
  const [diet, setDiet] = useState(user.diet);
  const [photo, setPhoto] = useState(user.photo || ""); // NEW
  const [message, setMessage] = useState("");

  // NEW: read the chosen picture
  function handlePhoto(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 1024 * 1024) {
      setMessage("Please choose a photo smaller than 1 MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setPhoto(reader.result);
      setMessage("Click Save to keep this photo");
    };
    reader.readAsDataURL(file);
  }

  function handleSave(e) {
    e.preventDefault();
    onUpdate({ ...user, name, diet, photo }); // CHANGED: photo added
    setMessage("Profile saved");
  }

  return (
    <main className="dashboard">
      <h2>Welcome, {user.name}</h2>

      <section className="panel">
        <h3>My Profile</h3>

        {/* NEW: show photo, or first letter of the name */}
        {photo ? (
          <img src={photo} alt="Profile" className="avatar" />
        ) : (
          <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
        )}

        <p>{user.email}</p>
        <form onSubmit={handleSave}>
          {/* NEW: choose photo */}
          <input type="file" accept="image/*" onChange={handlePhoto} />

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