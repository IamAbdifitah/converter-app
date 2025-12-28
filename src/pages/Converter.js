import { useState, useRef, useEffect } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function Converter({ user }) {
  const navigate = useNavigate();

  const [files, setFiles] = useState([]);
  const [results, setResults] = useState([]);
  const [converting, setConverting] = useState(false);

  /* ===== PROFILE MENU ===== */
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  /* ===== FILE HANDLERS ===== */
  const onDrop = (e) => {
    e.preventDefault();
    setFiles([...e.dataTransfer.files]);
  };

  const onPick = (e) => setFiles([...e.target.files]);

  /* ===== CONVERT ===== */
  const convertAll = async () => {
    if (!files.length) return;

    setConverting(true);
    setResults([]);

    for (let file of files) {
      if (!file.type.includes("jpg") && !file.type.includes("jpeg")) continue;

      const png = await convertToPng(file);
      setResults((prev) => [...prev, png]);

      if (user?.id) {
        await supabase.from("conversions").insert({
          user_id: user.id,
          original_name: file.name,
          converted_name: png.name,
        });
      }
    }
    setConverting(false);
  };

  const convertToPng = (file) =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        canvas.getContext("2d").drawImage(img, 0, 0);
        const url = canvas.toDataURL("image/png");
        resolve({
          url,
          name: file.name.replace(/\.(jpg|jpeg)$/i, ".png"),
        });
      };
      img.src = URL.createObjectURL(file);
    });

  const download = (url, name) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
  };

  return (
    <div style={page}>
      {/* ===== TOP BAR ===== */}
      <div style={topBar}>
        <h3>🖼 JPG → PNG Converter</h3>

        <div ref={menuRef} style={{ position: "relative" }}>
          <button style={avatarBtn} onClick={() => setOpen(!open)}>
            {user?.email?.charAt(0).toUpperCase()}
          </button>

          {open && (
            <div style={profileCard}>
              <p style={profileEmail}>{user?.email}</p>
              <button style={logoutBtn} onClick={logout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ===== HERO / INTRO ===== */}
      <div style={hero}>
        <h1>👋 Welcome</h1>
        <p style={{ color: "#555" }}>
          Convert your JPG images into high-quality PNG instantly.
          No upload, no server — everything runs inside your browser.
        </p>

        <div style={steps}>
          <div style={stepCard}>
            <h4>1️⃣ Import</h4>
            <p>Select or drag JPG images</p>
          </div>
          <div style={stepCard}>
            <h4>2️⃣ Convert</h4>
            <p>One-click conversion</p>
          </div>
          <div style={stepCard}>
            <h4>3️⃣ Download</h4>
            <p>Save PNG files</p>
          </div>
        </div>
      </div>

      {/* ===== CONVERTER ===== */}
      <div style={card}>
        <div
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
          style={dropZone}
        >
          <p>Drag & Drop JPG files here</p>

          <label style={importBtn}>
            Import Images
            <input
              type="file"
              hidden
              multiple
              accept="image/jpeg,image/jpg"
              onChange={onPick}
            />
          </label>
        </div>

        <button
          style={primaryBtn}
          disabled={converting || !files.length}
          onClick={convertAll}
        >
          {converting ? "Converting..." : `Convert ${files.length} Image(s)`}
        </button>

        {results.length > 0 && (
          <div>
            <h4>Converted Files</h4>
            {results.map((r, i) => (
              <div key={i} style={resultRow}>
                <span>{r.name}</span>
                <button
                  style={downloadBtn}
                  onClick={() => download(r.url, r.name)}
                >
                  Download
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ===== SCREENSHOTS ===== */}
      <div style={screenshots}>
        <h3>📸 App Preview</h3>
        <img src="/screenshots/step1.png" style={shot} />
        <img src="/screenshots/step2.png" style={shot} />
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const page = {
  minHeight: "100vh",
  background: "linear-gradient(135deg,#eef2ff,#f8fafc)",
  padding: 24,
};

const topBar = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 20,
};

const avatarBtn = {
  width: 42,
  height: 42,
  borderRadius: "50%",
  background: "#1e3a8a",
  color: "#fff",
  border: "none",
  fontWeight: "bold",
  cursor: "pointer",
};

const profileCard = {
  position: "absolute",
  right: 0,
  top: 50,
  width: 240,
  background: "#0f172a",
  color: "#fff",
  borderRadius: 14,
  padding: 16,
  boxShadow: "0 20px 40px rgba(0,0,0,.4)",
};

const profileEmail = {
  fontSize: 14,
  marginBottom: 14,
  wordBreak: "break-all",
};

const logoutBtn = {
  width: "100%",
  padding: 10,
  borderRadius: 10,
  border: "none",
  background: "#ef4444",
  color: "#fff",
  cursor: "pointer",
};

const hero = {
  textAlign: "center",
  maxWidth: 800,
  margin: "0 auto 30px",
};

const steps = {
  display: "flex",
  gap: 14,
  justifyContent: "center",
};

const stepCard = {
  background: "#f1f5f9",
  padding: 14,
  borderRadius: 14,
};

const card = {
  maxWidth: 700,
  margin: "0 auto",
  background: "#fff",
  padding: 28,
  borderRadius: 20,
  boxShadow: "0 20px 50px rgba(0,0,0,.12)",
};

const dropZone = {
  border: "2px dashed #cbd5e1",
  padding: 24,
  borderRadius: 14,
  textAlign: "center",
  marginBottom: 16,
};

const importBtn = {
  padding: "10px 18px",
  background: "#e5e7eb",
  borderRadius: 999,
  cursor: "pointer",
};

const primaryBtn = {
  width: "100%",
  padding: 14,
  borderRadius: 14,
  background: "#4f46e5",
  color: "#fff",
  border: "none",
};

const resultRow = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: 10,
};

const downloadBtn = {
  background: "#111827",
  color: "#fff",
  borderRadius: 999,
  padding: "6px 14px",
  border: "none",
};

const screenshots = {
  maxWidth: 800,
  margin: "40px auto",
};

const shot = {
  width: "100%",
  borderRadius: 14,
  marginTop: 10,
};
