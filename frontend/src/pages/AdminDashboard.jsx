import { useState } from "react";
import recipes from "../data/recipes";
import { getUsers, saveUsers } from "../data/users";
import "../admin.css";

function AdminDashboard() {
  const [users, setUsers] = useState(getUsers);
  const [list, setList] = useState(recipes);

  function approveUser(email) {
    const updated = users.map((u) => (u.email === email ? { ...u, status: "approved" } : u));
    saveUsers(updated);
    setUsers(updated);
  }

  function deleteUser(email) {
    const updated = users.filter((u) => u.email !== email);
    saveUsers(updated);
    setUsers(updated);
  }

  function deleteRecipe(id) {
    setList(list.filter((r) => r.id !== id));
  }

  return (
    <main className="admin">
      <h2>Admin Dashboard</h2>
      <p>Users: {users.length} | Recipes: {list.length}</p>

      <h3>Users</h3>
      <table>
        <tbody>
          {users.map((u) => (
            <tr key={u.email}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.status}</td>
              <td>
                {u.status === "pending" && <button onClick={() => approveUser(u.email)}>Approve</button>}
                <button onClick={() => deleteUser(u.email)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Recipes</h3>
      <table>
        <tbody>
          {list.map((r) => (
            <tr key={r.id}>
              <td>{r.title}</td>
              <td>{r.category}</td>
              <td><button onClick={() => deleteRecipe(r.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export default AdminDashboard;