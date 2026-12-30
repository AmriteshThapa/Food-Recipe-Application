import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import RecipeDetails from "./pages/RecipeDetails";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import "./App.css";
import "./dashboard.css";
import AddRecipe from "./pages/AddRecipe";

function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")));

  function saveUser(data) {
    setUser(data);
    localStorage.setItem("user", JSON.stringify(data));
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("user");
  }

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={logout} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/recipes/:id" element={<RecipeDetails />} />
        <Route path="/login" element={user ? <Navigate to="/account" /> : <Login onLogin={saveUser} />} />
        <Route path="/signup" element={user ? <Navigate to="/account" /> : <Signup onLogin={saveUser} />} />
        <Route path="/account" element={user ? <UserDashboard user={user} onUpdate={saveUser} /> : <Navigate to="/login" />} />
        <Route path="/admin" element={user?.role === "admin" ? <AdminDashboard /> : <Navigate to="/" />} />
        <Route path="/add" element={user ? <AddRecipe user={user} /> : <Navigate to="/" />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;