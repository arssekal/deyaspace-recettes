function RecipeDetails({ recipe, onClose }) {
  if (!recipe) {
    return null;
  }

  return (
    <section className="recipe-details">
      <button className="back-button" onClick={onClose}>
        ← Retour aux recettes
      </button>

      <div className="details-header">
        <span className="recipe-category">{recipe.categorie}</span>
        <h2>{recipe.titre}</h2>

        <div className="recipe-meta">
          <span>◷ {recipe.temps_minutes} min</span>
          <span>♧ {recipe.portions} personnes</span>
        </div>
      </div>

      <div className="details-section">
        <h3>Ingrédients</h3>
        <ul>
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>
      </div>

      <div className="details-section">
        <h3>Préparation</h3>
        <ol>
          {recipe.etapes.map((etape, index) => (
            <li key={index}>{etape}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default RecipeDetails;