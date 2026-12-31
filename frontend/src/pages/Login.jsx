import { findUser } from "../data/users";
import { useState } from "react";
import { Link } from "react-router-dom";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  function handleSubmit(e) {
  e.preventDefault();
  if (role === "user" && findUser(email)?.status !== "approved") {
    alert("This account is not approved yet.");
    return;
  }
  onLogin({ name: email.split("@")[0], email, role, diet: "Vegetarian" });
}

  return (
    <main className="auth">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={6} required />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="user">User</option>
          <option value="admin">Admin (demo)</option>
        </select>
        <button type="submit" className="register-btn">Login</button>
      </form>
      <p>New here? <Link to="/signup">Create an account</Link></p>
    </main>
  );
}

export default Login;