import { useState } from "react";
import recipes from "../data/recipes";

function AdminDashboard() {
  const [list, setList] = useState(recipes);
  const categories = new Set(list.map((r) => r.category));

  return (
    <main className="dashboard">
      <h2>Admin Dashboard</h2>

      <div className="stats">
        <div className="panel"><h3>{list.length}</h3><p>Recipes</p></div>
        <div className="panel"><h3>{categories.size}</h3><p>Categories</p></div>
      </div>

      <section className="panel">
        <h3>Manage Recipes</h3>
        <table>
          <thead>
            <tr><th>Name</th><th>Category</th><th>Action</th></tr>
          </thead>
          <tbody>
            {list.map((r) => (
              <tr key={r.id}>
                <td>{r.title}</td>
                <td>{r.category}</td>
                <td>
                  <button className="login-btn" onClick={() => setList(list.filter((x) => x.id !== r.id))}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default AdminDashboard;