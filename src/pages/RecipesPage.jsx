import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import RecipeList from "../components/recipes/RecipeList";
import RecipeDetails from "../components/recipes/RecipeDetails";
import RecipeSearch from "../components/recipes/RecipeSearch";

function RecipesPage() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [recettes, setRecettes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchRecipes() {
      const { data, error } = await supabase
        .from("recettes")
        .select("*")
        .order("id", { ascending: true });

      if (error) {
        console.error("Erreur lors de la récupération des recettes :", error);
        setError(error.message);
      } else {
        console.log("Recettes récupérées :", data);
        setRecettes(data);
      }
      setLoading(false);
    }

    fetchRecipes();
  }, []);

  const filteredRecipes = recettes.filter((recipe) =>
    recipe.titre.toLowerCase().includes(searchTerm.toLowerCase()),
  );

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
      ) : (
        <>
          <RecipeSearch searchTerm={searchTerm} onSearch={setSearchTerm} />

          <RecipeList recipes={filteredRecipes} onSelect={setSelectedRecipe} />
        </>
      )}
    </main>
  );
}

export default RecipesPage;
