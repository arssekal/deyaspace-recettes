function RecipeCard({ recipe }) {
  return (
    <article className="recipe-card">
      <h2>{recipe.titre}</h2>

      <p>Category: {recipe.categorie}</p>

      <p>Preparation time: {recipe.temps_minutes} minutes</p>

      <p>Servings: {recipe.portions}</p>
    </article>
  );
}

export default RecipeCard;