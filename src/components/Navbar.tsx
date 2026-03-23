import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 4%",
        height: "68px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled
          ? "rgba(20,20,20,0.98)"
          : "linear-gradient(to bottom, rgba(0,0,0,0.7), transparent)",
        transition: "background 0.4s ease",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
        <span
          onClick={() => navigate("/")}
          style={{
            fontSize: "28px",
            fontWeight: 900,
            color: "#e50914",
            cursor: "pointer",
            letterSpacing: "-1px",
          }}
        >
          NETFLUX
        </span>

        <div style={{ display: "flex", gap: "20px" }}>
          {[
            { label: "Accueil", path: "/" },
            { label: "Recherche", path: "/search" },
            { label: "Favoris", path: "/favorites" },
          ].map(({ label, path }) => (
            <span
              key={path}
              onClick={() => navigate(path)}
              style={{
                fontSize: "14px",
                color: location.pathname === path ? "#fff" : "#b3b3b3",
                cursor: "pointer",
                fontWeight: location.pathname === path ? 600 : 400,
                transition: "color 0.2s",
              }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      <div style={{ position: "relative" }}>
        <div
          onClick={() => setMenuOpen((m) => !m)}
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "4px",
            background: "#e50914",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: 700,
          }}
        >
          {user?.avatar}
        </div>

        {menuOpen && (
          <div
            style={{
              position: "absolute",
              top: "48px",
              right: 0,
              background: "#1f1f1f",
              border: "1px solid #333",
              borderRadius: "4px",
              padding: "8px 0",
              minWidth: "180px",
              animation: "fadeIn 0.2s ease",
            }}
          >
            <div
              style={{ padding: "10px 16px", borderBottom: "1px solid #333" }}
            >
              <p style={{ fontSize: "14px", fontWeight: 600 }}>{user?.name}</p>
              <p
                style={{ fontSize: "12px", color: "#b3b3b3", marginTop: "2px" }}
              >
                {user?.email}
              </p>
            </div>
            <button
              onClick={handleLogout}
              style={{
                width: "100%",
                padding: "10px 16px",
                background: "none",
                border: "none",
                color: "#b3b3b3",
                fontSize: "14px",
                textAlign: "left",
                cursor: "pointer",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#b3b3b3")}
            >
              Se déconnecter
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
