import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      const { data, error } = await supabase
        .from("users")
        .select("email, created_at")
        .order("created_at", { ascending: false });

      if (!error) setUsers(data || []);
      setLoading(false);
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div style={center}>
        <div style={spinner}></div>
        <p>Loading users...</p>
      </div>
    );
  }

  return (
    <div style={page}>
      <div style={header}>
        <h1 style={title}>Admin Dashboard</h1>
        <p style={subtitle}>Registered Google Users</p>
      </div>

      <div style={card}>
        <div style={tableHead}>
          <span>Email</span>
          <span>Joined</span>
        </div>

        {users.map((u, i) => (
          <div key={i} style={row}>
            <span>{u.email}</span>
            <span style={date}>
              {new Date(u.created_at).toLocaleDateString()}
            </span>
          </div>
        ))}

        {users.length === 0 && (
          <div style={empty}>
            <p>No users found</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ===== STYLES ===== */

const page = {
  minHeight: "100vh",
  background: "linear-gradient(135deg,#eef2ff,#f8fafc)",
  padding: "40px 16px",
};

const header = {
  maxWidth: 900,
  margin: "0 auto 24px",
};

const title = {
  fontSize: 32,
  fontWeight: 700,
};

const subtitle = {
  color: "#6b7280",
  marginTop: 4,
};

const card = {
  maxWidth: 900,
  margin: "0 auto",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 20px 45px rgba(0,0,0,0.08)",
  overflow: "hidden",
};

const tableHead = {
  display: "flex",
  justifyContent: "space-between",
  padding: "14px 22px",
  fontWeight: 600,
  background: "#f1f5f9",
  color: "#374151",
};

const row = {
  display: "flex",
  justifyContent: "space-between",
  padding: "14px 22px",
  borderBottom: "1px solid #eee",
  fontSize: 15,
};

const date = {
  color: "#6b7280",
};

const empty = {
  padding: 30,
  textAlign: "center",
  color: "#9ca3af",
};

const center = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
};

const spinner = {
  width: 38,
  height: 38,
  border: "4px solid #e5e7eb",
  borderTop: "4px solid #4f46e5",
  borderRadius: "50%",
  animation: "spin 1s linear infinite",
};
