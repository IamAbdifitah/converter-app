import { useEffect } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        navigate("/converter");
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session) {
          navigate("/converter");
        }
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
    });
  };

  return (
    <div style={loginPage}>
      <div style={loginCard}>
        <h1>🚀 JPG → PNG Converter</h1>
        <p style={{ color: "#3e2723" }}>
          Sign in with Google to start converting images instantly.
        </p>

        <button style={googleBtn} onClick={loginWithGoogle}>
          Continue with Google
        </button>
      </div>
    </div>
  );
}

/* ===== STYLES ===== */

const loginPage = {
  position: "fixed",
  inset: 0,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#3e2723",
};

const loginCard = {
  background: "#fff",
  padding: 32,
  borderRadius: 20,
  textAlign: "center",
  width: 340,
  boxShadow: "0 20px 50px rgba(0,0,0,.15)",
};

const googleBtn = {
  marginTop: 20,
  width: "100%",
  padding: 14,
  borderRadius: 12,
  border: "none",
  background: "#111827",
  color: "#fff",
  fontSize: 16,
  cursor: "pointer",
};
