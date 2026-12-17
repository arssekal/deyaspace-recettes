import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

function AuthPage({ onAuthSuccess, onCancel }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      setLoading(false);
      if (error) return setError(error.message);
      onAuthSuccess?.();
    } else {
      const { error } = await supabase.auth.signUp({ email, password });
      setLoading(false);
      if (error) return setError(error.message);
      setMessage(
        "Compte créé. Vérifie ton email si la confirmation est activée, puis connecte-toi.",
      );
      setMode("login");
    }
  };

  return (
    <section className="recipe-details" style={{ maxWidth: 480 }}>
      <button type="button" className="back-button" onClick={onCancel}>
        ← Retour aux recettes
      </button>

      <div className="details-header">
        <h2>{mode === "login" ? "Connexion" : "Inscription"}</h2>
      </div>

      <form onSubmit={handleSubmit} style={{ marginTop: 24 }}>
        <div className="form-field">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="toi@exemple.com"
          />
        </div>

        <div className="form-field">
          <label>Mot de passe</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            placeholder="6 caractères minimum"
          />
        </div>

        {error && <p className="form-error">{error}</p>}
        {message && <p style={{ color: "#147d70", fontSize: 13 }}>{message}</p>}

        <div className="form-actions">
          <button type="submit" className="form-submit" disabled={loading}>
            {loading
              ? "Chargement..."
              : mode === "login"
                ? "Se connecter"
                : "S'inscrire"}
          </button>
        </div>
      </form>

      <p style={{ marginTop: 18, fontSize: 13, color: "#777" }}>
        {mode === "login" ? (
          <>
            Pas de compte ?{" "}
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setError(null);
                setMessage(null);
              }}
              style={{
                background: "none",
                border: "none",
                color: "#147d70",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              S'inscrire
            </button>
          </>
        ) : (
          <>
            Déjà un compte ?{" "}
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError(null);
                setMessage(null);
              }}
              style={{
                background: "none",
                border: "none",
                color: "#147d70",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Se connecter
            </button>
          </>
        )}
      </p>
    </section>
  );
}

export default AuthPage;
