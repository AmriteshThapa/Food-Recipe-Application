import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <h3>Foodie</h3>
      <p>Explore, cook and share recipes.</p>
      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/recipes">Recipes</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Sign Up</Link>
      </div>
      <p>© 2026 Foodie</p>
    </footer>
  );
}

export default Footer;