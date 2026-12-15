import RecipeCard from "./RecipeCard";

function RecipeList({ recipes, onSelect }) {
  return (
    <div className="recipe-list">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} onSelect={onSelect} />
      ))}
    </div>
  );
}

export default RecipeList;