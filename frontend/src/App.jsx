import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const API = "http://localhost:5000/api/users";

  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: ""
  });

  const [editId, setEditId] = useState(null);

  // 🔹 Fetch users
  const fetchUsers = async () => {
    const res = await axios.get(API);
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 🔹 Add / Update
  const handleSubmit = async () => {
    if (!form.name) return;

    if (editId) {
      await axios.put(`${API}/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post(API, form);
    }

    setForm({ name: "", email: "", age: "" });
    fetchUsers();
  };

  // 🔹 Delete
  const deleteUser = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchUsers();
  };

  // 🔹 Edit
  const editUser = (user) => {
    setForm(user);
    setEditId(user._id);
  };

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h1>🚀 User Management System</h1>

      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        placeholder="Age"
        value={form.age}
        onChange={(e) =>
          setForm({ ...form, age: e.target.value })
        }
      />

      <br /><br />

      <button onClick={handleSubmit}>
        {editId ? "Update User" : "Add User"}
      </button>

      <hr />

      {users.map((user) => (
        <div key={user._id}>
          <p>
            {user.name} | {user.email} | {user.age}
          </p>

          <button onClick={() => editUser(user)}>
            Edit
          </button>

          <button onClick={() => deleteUser(user._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;