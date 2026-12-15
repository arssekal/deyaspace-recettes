function RecipeCard({ recipe, onSelect }) {
  return (
    <article className="recipe-card">
      <div className="recipe-card-header">
        <span className="recipe-category">{recipe.categorie}</span>
        <span className="recipe-id">#{String(recipe.id).padStart(2, "0")}</span>
      </div>

      <h2>{recipe.titre}</h2>

      <div className="recipe-meta">
        <span>
          <span className="meta-icon">◷</span>
          {recipe.temps_minutes} min
        </span>

        <span>
          <span className="meta-icon">♧</span>
          {recipe.portions} personnes
        </span>
      </div>

      <button onClick={() => onSelect(recipe)}>
        Voir la recette <span>→</span>
      </button>
    </article>
  );
}

export default RecipeCard;