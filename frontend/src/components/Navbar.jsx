import { Link } from "react-router-dom";

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <img src="/images/logo.png" alt="Foodie" />
      </Link>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/recipes">Recipes</Link></li>
        {user && <li><Link to="/account">My Account</Link></li>}
        {user && <li><Link to="/add">Add Recipe</Link></li>}
        {user?.role === "admin" && <li><Link to="/admin">Admin</Link></li>}
      </ul>

      <div className="nav-buttons">
        {user ? (
          <button className="login-btn" onClick={onLogout}>Logout</button>
        ) : (
          <>
            <Link to="/login" className="login-btn">Login</Link>
            <Link to="/signup" className="register-btn">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;