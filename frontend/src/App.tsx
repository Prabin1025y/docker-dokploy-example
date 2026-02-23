// src/App.tsx
import { useState, useEffect, type FormEvent } from "react";

interface User {
  _id: string;
  name: string;
  email: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/users");
      const data: User[] = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const createUser = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data: User = await res.json();
      setUsers((prev) => [...prev, data]);
      setName("");
      setEmail("");
    } catch (err) {
      console.error("Error creating user:", err);
    }
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "2rem auto",
        fontFamily: "Arial, sans-serif",
        padding: "1rem",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#333" }}>User Management</h1>

      <form
        onSubmit={createUser}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          marginBottom: "2rem",
          background: "#f9f9f9",
          padding: "1rem",
          borderRadius: "8px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        }}
      >
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{
            flex: "1 1 200px",
            padding: "0.5rem",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            flex: "1 1 200px",
            padding: "0.5rem",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "0.5rem 1.5rem",
            borderRadius: "4px",
            border: "none",
            backgroundColor: "#4CAF50",
            color: "white",
            cursor: "pointer",
            flex: "0 0 auto",
          }}
        >
          Create User
        </button>
      </form>

      <div
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        }}
      >
        {users.map((user) => (
          <div
            key={user._id}
            style={{
              padding: "1rem",
              borderRadius: "8px",
              background: "#fff",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              transition: "transform 0.2s",
            }}
          >
            <h3 style={{ margin: "0 0 0.5rem 0", color: "#333" }}>
              {user.name}
            </h3>
            <p style={{ margin: 0, color: "#666" }}>{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;