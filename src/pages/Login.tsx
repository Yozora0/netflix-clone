import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) {
      setError("Remplis tous les champs.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await login(email, password);
      navigate("/");
    } catch {
      setError("Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#141414",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "450px",
          padding: "60px 68px",
          background: "rgba(0,0,0,0.75)",
          borderRadius: "4px",
        }}
      >
        <h1 style={{ fontSize: "32px", fontWeight: 700, marginBottom: "28px" }}>
          Connexion
        </h1>

        {error && (
          <div
            style={{
              background: "#e87c03",
              padding: "10px 16px",
              borderRadius: "4px",
              fontSize: "14px",
              marginBottom: "16px",
            }}
          >
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "16px" }}
        >
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: "16px",
              borderRadius: "4px",
              border: "none",
              background: "#333",
              color: "#fff",
              fontSize: "16px",
              outline: "none",
            }}
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              padding: "16px",
              borderRadius: "4px",
              border: "none",
              background: "#333",
              color: "#fff",
              fontSize: "16px",
              outline: "none",
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "16px",
              borderRadius: "4px",
              border: "none",
              background: loading ? "#b00710" : "#e50914",
              color: "#fff",
              fontSize: "16px",
              fontWeight: 700,
              marginTop: "8px",
              transition: "background 0.2s",
            }}
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <p style={{ marginTop: "16px", fontSize: "13px", color: "#b3b3b3" }}>
          Mot de passe oublié ? Mets n'importe quoi, c'est une démo !
        </p>
      </div>
    </div>
  );
}
