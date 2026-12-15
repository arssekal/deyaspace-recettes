import RecipeCard from "./RecipeCard";

function RecipeList({ recipes, onSelect }) {
  if (recipes.length === 0) {
    return (
      <div className="empty-state">
        <h2>Aucune recette trouvée</h2>
        <p>Essayez avec un autre titre.</p>
      </div>
    );
  }

  return (
    <div className="recipe-list">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} onSelect={onSelect} />
      ))}
    </div>
  );
}

export default RecipeList;