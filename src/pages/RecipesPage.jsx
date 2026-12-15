import recettes from "../data/recettes.json";
import RecipeList from "../components/recipes/RecipeList";

function RecipesPage() {
  return (
    <main>
      <h1>Mon carnet de recettes</h1>

      <RecipeList recipes={recettes} />
    </main>
  );
}

export default RecipesPage;