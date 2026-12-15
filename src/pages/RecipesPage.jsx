import { useState } from "react";
import recettes from "../data/recettes.json";
import RecipeList from "../components/recipes/RecipeList";
import RecipeDetails from "../components/recipes/RecipeDetails";

function RecipesPage() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  return (
    <main>
      <h1>Mon carnet de recettes</h1>

      {selectedRecipe ? (
        <RecipeDetails
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      ) : (
        <RecipeList recipes={recettes} onSelect={setSelectedRecipe} />
      )}
    </main>
  );
}

export default RecipesPage;
