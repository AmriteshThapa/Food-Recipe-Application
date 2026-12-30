import { Link } from "react-router-dom";

function Navbar({ user, onOpenAuth, onLogout }) {
  return (
    <nav className="navbar">
      <div className="logo">Foodie</div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/recipes">Recipes</Link></li>
        {user && <li><Link to="/account">My Account</Link></li>}
        {user?.role === "admin" && <li><Link to="/admin">Admin</Link></li>}
      </ul>

      <div className="nav-buttons">
        {user ? (
          <button className="login-btn" onClick={onLogout}>Logout</button>
        ) : (
          <>
            <button className="login-btn" onClick={() => onOpenAuth("login")}>Login</button>
            <button className="register-btn" onClick={() => onOpenAuth("register")}>Register</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;