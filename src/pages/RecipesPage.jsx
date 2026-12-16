import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import RecipeList from "../components/recipes/RecipeList";
import RecipeDetails from "../components/recipes/RecipeDetails";
import RecipeSearch from "../components/recipes/RecipeSearch";
import RecipeForm from "../components/recipes/RecipeForm";
import CategoryFilter from "../components/recipes/CategoryFilter";

function RecipesPage() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("Toutes");
  const [recettes, setRecettes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function fetchRecipes() {
      const { data, error } = await supabase
        .from("recettes")
        .select("*")
        .order("id", { ascending: true });

      if (cancelled) return;

      if (error) {
        setError(error.message);
      } else {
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
          Erreur de chargement : {error}
        </p>
      </main>
    );
  }

  return (
    <main>
      <h1>Mon carnet de recettes</h1>

      {selectedRecipe ? (
        <RecipeDetails
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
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

          <div className="add-recipe-wrapper">
            <button
              className="add-recipe-button"
              onClick={() => setShowForm(true)}
            >
              ＋ Ajouter une recette
            </button>
          </div>

          <RecipeList recipes={filteredRecipes} onSelect={setSelectedRecipe} />
        </>
      )}
    </main>
  );
}

export default RecipesPage;
