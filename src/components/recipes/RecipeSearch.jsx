function RecipeSearch({ searchTerm, onSearch }) {
  return (
    <div className="recipe-search">
      <input
        type="text"
        placeholder="Rechercher une recette..."
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}

export default RecipeSearch;