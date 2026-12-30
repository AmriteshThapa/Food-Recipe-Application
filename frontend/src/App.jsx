import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoginModal from "./components/LoginModal";
import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import RecipeDetails from "./pages/RecipeDetails";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import "./App.css";
import "./dashboard.css";

function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")));
  const [authMode, setAuthMode] = useState(null);

  function saveUser(data) {
    setUser(data);
    localStorage.setItem("user", JSON.stringify(data));
    setAuthMode(null);
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("user");
  }

  return (
    <BrowserRouter>
      <Navbar user={user} onOpenAuth={setAuthMode} onLogout={logout} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/recipes/:id" element={<RecipeDetails />} />
        <Route path="/account" element={user ? <UserDashboard user={user} onUpdate={saveUser} /> : <Navigate to="/" />} />
        <Route path="/admin" element={user?.role === "admin" ? <AdminDashboard /> : <Navigate to="/" />} />
      </Routes>

      {authMode && (
        <LoginModal mode={authMode} onClose={() => setAuthMode(null)} onLogin={saveUser} />
      )}
    </BrowserRouter>
  );
}

export default App;