import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import RecipeList from "../components/recipes/RecipeList";
import RecipeDetails from "../components/recipes/RecipeDetails";
import RecipeSearch from "../components/recipes/RecipeSearch";
import RecipeForm from "../components/recipes/RecipeForm";
import CategoryFilter from "../components/recipes/CategoryFilter";
import AuthPage from "../pages/AuthPage";

function RecipesPage() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("Toutes");
  const [recettes, setRecettes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      },
    );
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function fetchRecipes() {
      const { data, error } = await supabase
        .from("recettes")
        .select("*")
        .order("id", { ascending: true });
      if (cancelled) return;
      if (error) setError(error.message);
      else {
        setRecettes(data);
        setError(null);
      }
      setLoading(false);
    }
    fetchRecipes();
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const filteredRecipes = recettes.filter((recipe) => {
    const matchesSearch = recipe.titre
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      activeCategory === "Toutes" || recipe.categorie === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCreated = () => {
    setShowForm(false);
    setLoading(true);
    setReloadKey((k) => k + 1);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  if (loading) {
    return (
      <main>
        <h1>Mon carnet de recettes</h1>
        <p style={{ textAlign: "center", color: "#777770" }}>Chargement...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <h1>Mon carnet de recettes</h1>
        <p style={{ textAlign: "center", color: "#c0392b" }}>
          Erreur : {error}
        </p>
      </main>
    );
  }

  return (
    <main>
      <div className="page-header">
        <h1>Mon carnet de recettes</h1>

        <div className="auth-controls">
          {user ? (
            <div className="user-badge">
              <span className="user-avatar">
                {user.email?.[0]?.toUpperCase() ?? "?"}
              </span>
              <span className="user-email" title={user.email}>
                {user.email}
              </span>
              <button className="auth-btn" onClick={handleLogout}>
                Déconnexion
              </button>
            </div>
          ) : (
            <button
              className="auth-btn auth-btn-primary"
              onClick={() => setShowAuth(true)}
            >
              Connexion
            </button>
          )}
        </div>
      </div>

      {selectedRecipe ? (
        <RecipeDetails
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      ) : showAuth ? (
        <AuthPage
          onAuthSuccess={() => setShowAuth(false)}
          onCancel={() => setShowAuth(false)}
        />
      ) : showForm ? (
        <RecipeForm
          onCreated={handleCreated}
          onCancel={() => setShowForm(false)}
        />
      ) : (
        <>
          <RecipeSearch searchTerm={searchTerm} onSearch={setSearchTerm} />
          <CategoryFilter
            activeCategory={activeCategory}
            onChange={setActiveCategory}
          />

          {user && (
            <div className="add-recipe-wrapper">
              <button
                className="add-recipe-button"
                onClick={() => setShowForm(true)}
              >
                ＋ Ajouter une recette
              </button>
            </div>
          )}

          <RecipeList recipes={filteredRecipes} onSelect={setSelectedRecipe} />
        </>
      )}
    </main>
  );
}

export default RecipesPage;