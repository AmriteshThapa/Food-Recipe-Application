import { useState } from "react";

const options = ["Breakfast", "Lunch", "Dinner", "Snacks", "Desserts", "Beverages"];

function AddRecipe({ user }) {
  const [form, setForm] = useState({
    title: "", description: "", category: "Breakfast",
    prepTime: "", cookTime: "", ingredients: "", steps: "",
  });
  const [image, setImage] = useState("");
  const [message, setMessage] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      setMessage("Choose a photo smaller than 1 MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
      setMessage("");
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!image) {
      setMessage("Please choose a photo");
      return;
    }
    const recipe = {
      ...form,
      id: Date.now(),
      createdBy: user.email.toLowerCase(),
      image,
      prepTime: Number(form.prepTime),
      cookTime: Number(form.cookTime),
      ingredients: form.ingredients.split("\n").filter(Boolean),
      steps: form.steps.split("\n").filter(Boolean),
    };
    const saved = JSON.parse(localStorage.getItem("myRecipes") || "[]");
    try {
      localStorage.setItem("myRecipes", JSON.stringify([...saved, recipe]));
      window.location.assign("/recipes");
    } catch {
      setMessage("Browser storage is full. Use a smaller photo.");
    }
  }

  return (
    <main className="auth">
      <h2>Add Recipe</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Recipe name" onChange={handleChange} required />
        <input name="description" placeholder="Short description" onChange={handleChange} required />
        <select name="category" onChange={handleChange}>
          {options.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="prepTime" type="number" min="0" placeholder="Prep time (mins)" onChange={handleChange} required />
        <input name="cookTime" type="number" min="0" placeholder="Cook time (mins)" onChange={handleChange} required />
        <textarea name="ingredients" rows="5" placeholder="Ingredients, one per line" onChange={handleChange} required />
        <textarea name="steps" rows="5" placeholder="Steps, one per line" onChange={handleChange} required />
        <input type="file" accept="image/*" onChange={handleImage} />
        <button type="submit" className="register-btn">Save Recipe</button>
      </form>
      <p>{message}</p>
    </main>
  );
}

export default AddRecipe;