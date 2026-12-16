import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";

function RecipeForm({ onCreated, onCancel }) {
  const [form, setForm] = useState({
    titre: "",
    categorie: "Plat",
    temps_minutes: "",
    portions: "",
    ingredients: "",
    etapes: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) setErrors({ ...errors, [field]: null });
  };

  const validate = () => {
    const e = {};
    if (!form.titre.trim()) e.titre = "Le titre est obligatoire.";
    if (!form.temps_minutes || Number(form.temps_minutes) <= 0)
      e.temps_minutes = "Le temps doit être un nombre positif.";
    if (!form.portions || Number(form.portions) <= 0)
      e.portions = "Les portions doivent être un nombre positif.";
    if (!form.ingredients.trim())
      e.ingredients = "Ajoute au moins un ingrédient.";
    if (!form.etapes.trim()) e.etapes = "Ajoute au moins une étape.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;

    setSubmitting(true);

    const ingredients = form.ingredients
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const etapes = form.etapes
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const { data: maxRow, error: maxError } = await supabase
      .from("recettes")
      .select("id")
      .order("id", { ascending: false })
      .limit(1);

    if (maxError) {
      setServerError(maxError.message);
      setSubmitting(false);
      return;
    }

    const nextId = (maxRow?.[0]?.id ?? 0) + 1;

    const { error } = await supabase.from("recettes").insert({
      id: nextId,
      titre: form.titre.trim(),
      categorie: form.categorie,
      temps_minutes: Number(form.temps_minutes),
      portions: Number(form.portions),
      ingredients,
      etapes,
    });

    setSubmitting(false);

    if (error) {
      setServerError(error.message);
      return;
    }

    setForm({
      titre: "",
      categorie: "Plat",
      temps_minutes: "",
      portions: "",
      ingredients: "",
      etapes: "",
    });
    setErrors({});
    onCreated?.();
  };

  return (
    <section className="recipe-details">
      <button
        type="button"
        className="back-button"
        onClick={onCancel}
        disabled={submitting}
      >
        ← Retour aux recettes
      </button>

      <div className="details-header">
        <h2>Ajouter une recette</h2>
      </div>

      <form className="recipe-form-inner" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label>Titre</label>
          <input
            type="text"
            value={form.titre}
            onChange={handleChange("titre")}
            placeholder="Ex : Tarte aux pommes"
          />
          {errors.titre && <span className="form-error">{errors.titre}</span>}
        </div>

        <div className="form-field">
          <label>Catégorie</label>
          <select value={form.categorie} onChange={handleChange("categorie")}>
            <option value="Entrée">Entrée</option>
            <option value="Plat">Plat</option>
            <option value="Dessert">Dessert</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label>Temps (minutes)</label>
            <input
              type="number"
              min="1"
              value={form.temps_minutes}
              onChange={handleChange("temps_minutes")}
              placeholder="30"
            />
            {errors.temps_minutes && (
              <span className="form-error">{errors.temps_minutes}</span>
            )}
          </div>

          <div className="form-field">
            <label>Portions</label>
            <input
              type="number"
              min="1"
              value={form.portions}
              onChange={handleChange("portions")}
              placeholder="4"
            />
            {errors.portions && (
              <span className="form-error">{errors.portions}</span>
            )}
          </div>
        </div>

        <div className="form-field">
          <label>Ingrédients (un par ligne)</label>
          <textarea
            rows={4}
            value={form.ingredients}
            onChange={handleChange("ingredients")}
            placeholder={"250 g de farine\n3 œufs\n50 cl de lait"}
          />
          {errors.ingredients && (
            <span className="form-error">{errors.ingredients}</span>
          )}
        </div>

        <div className="form-field">
          <label>Étapes (une par ligne)</label>
          <textarea
            rows={4}
            value={form.etapes}
            onChange={handleChange("etapes")}
            placeholder={"Mélanger la farine et les œufs.\nAjouter le lait."}
          />
          {errors.etapes && <span className="form-error">{errors.etapes}</span>}
        </div>

        {serverError && <p className="form-error">{serverError}</p>}

        <div className="form-actions">
          <button type="submit" className="form-submit" disabled={submitting}>
            {submitting ? "Enregistrement..." : "Ajouter la recette"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default RecipeForm;
