function RecipeCard({ recipe, onSelect }) {
  return (
    <article className="recipe-card">
      <h2>{recipe.titre}</h2>

      <p>Category: {recipe.categorie}</p>
      <p>Preparation time: {recipe.temps_minutes} minutes</p>
      <p>Servings: {recipe.portions}</p>

      <button onClick={() => onSelect(recipe)}>View recipe</button>
    </article>
  );
}

export default RecipeCard;