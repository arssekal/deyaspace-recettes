function RecipeDetails({ recipe, onClose }) {
  if (!recipe) {
    return null;
  }

  return (
    <section className="recipe-details">
      <button onClick={onClose}>Back to recipes</button>

      <h2>{recipe.titre}</h2>

      <p>Category: {recipe.categorie}</p>
      <p>Preparation time: {recipe.temps_minutes} minutes</p>
      <p>Servings: {recipe.portions}</p>

      <h3>Ingredients</h3>
      <ul>
        {recipe.ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient}</li>
        ))}
      </ul>

      <h3>Preparation steps</h3>
      <ol>
        {recipe.etapes.map((etape, index) => (
          <li key={index}>{etape}</li>
        ))}
      </ol>
    </section>
  );
}

export default RecipeDetails;