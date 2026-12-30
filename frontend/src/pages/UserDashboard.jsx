import { useState } from "react";
import { Link } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import recipes from "../data/recipes";

function UserDashboard({ user, onUpdate }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(user.name);
  const [diet, setDiet] = useState(user.diet);
  const [photo, setPhoto] = useState(user.photo || "");

  const myRecipes = recipes.filter((r) => r.createdBy === user.email.toLowerCase());
  const recommended = recipes.filter((r) => r.createdBy !== user.email.toLowerCase()).slice(0, 3);

  function openPopup() {
    setName(user.name);
    setDiet(user.diet);
    setPhoto(user.photo || "");
    setOpen(true);
  }

  function handlePhoto(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      alert("Please choose a photo smaller than 1 MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  }

  function handleSave(e) {
    e.preventDefault();
    onUpdate({ ...user, name, diet, photo });
    setOpen(false);
  }

  return (
    <main className="dashboard">
      <div className="profile-top">
        <h2>My Profile</h2>
        <button className="register-btn" onClick={openPopup}>Edit Profile</button>
      </div>

      <section className="profile-card">
        <img src={user.photo || "/images/default.png"} alt="Profile" className="avatar" />

        <div>
          <h3>{user.name}</h3>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Food preference:</b> {user.diet}</p>
          <p><b>Recipes created:</b> {myRecipes.length}</p>
        </div>
      </section>

      <h3>My Recipes</h3>
      {myRecipes.length === 0 ? (
        <p>You have not added any recipe yet. <Link to="/add">Add one</Link></p>
      ) : (
        <div className="recipe-grid">
          {myRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}

      <h3 className="section-title">Recommended for you</h3>
      <div className="recipe-grid">
        {recommended.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      {open && (
        <div className="overlay">
          <div className="modal">
            <button className="close-btn" onClick={() => setOpen(false)}>×</button>
            <h2>Edit Profile</h2>
            <form onSubmit={handleSave}>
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
          </div>
        </div>
      )}
    </main>
  );
}

export default UserDashboard;