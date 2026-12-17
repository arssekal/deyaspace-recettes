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

  // Suivre l'état d'authentification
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

  // Charger les recettes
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
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <h1 style={{ margin: 0 }}>Mon carnet de recettes</h1>
        {user ? (
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 13, color: "#777" }}>{user.email}</span>
            <button
              className="back-button"
              style={{ margin: 0 }}
              onClick={handleLogout}
            >
              Déconnexion
            </button>
          </div>
        ) : (
          <button
            className="back-button"
            style={{ margin: 0 }}
            onClick={() => setShowAuth(true)}
          >
            Connexion
          </button>
        )}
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
