import { useState } from "react";
import recettes from "../data/recettes.json";
import RecipeList from "../components/recipes/RecipeList";
import RecipeDetails from "../components/recipes/RecipeDetails";
import RecipeSearch from "../components/recipes/RecipeSearch";

function RecipesPage() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRecipes = recettes.filter((recipe) =>
    recipe.titre.toLowerCase().includes(searchTerm.toLowerCase()),
  );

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