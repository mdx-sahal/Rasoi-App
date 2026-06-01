import React from 'react';
import BookmarkIcon from './BookmarkIcon';

function RecipeDisplay({ recipe, isSaved, onSave, onUnsave }) {
  if (!recipe) return null;

  const title = recipe.recipe_name || recipe.title || "Your Custom Recipe";
  const time = recipe.estimated_time_minutes || recipe.estimated_time || "30";
  const macros = recipe.macro_breakdown || recipe.macros || {};
  const instructionsList = recipe.step_by_step_instructions || recipe.instructions || [];
  const ingredientsList = recipe.ingredients || recipe.ingredient_list || [];

  return (
    <div className="recipe-container">

      <div className="recipe-header">
        <h2>{title}</h2>
        <div className="recipe-meta">
          <span>⏱️ {time} mins</span>
          {macros.calories && <span>🔥 {macros.calories} Calories</span>}
        </div>
        {(onSave || onUnsave) && (
          <button
            className={`detail-save-btn ${isSaved ? 'detail-save-btn--saved' : ''}`}
            onClick={isSaved ? onUnsave : onSave}
            title={isSaved ? 'Remove from saved' : 'Save recipe'}
          >
            <BookmarkIcon filled={isSaved} size={20} />
          </button>
        )}
      </div>

      <div className="recipe-grid">

        {/* LEFT COLUMN — Ingredients + Pantry Staples + Nutrition */}
        <div className="recipe-text-column">

          <h3 className="recipe-section-title">Ingredients</h3>
          <ul>
            {ingredientsList.length > 0 ? (
              ingredientsList.map((item, index) => <li key={index}>{item}</li>)
            ) : (
              <li style={{ color: '#ea580c' }}>No primary ingredients returned by AI.</li>
            )}
          </ul>

          {recipe.missing_ingredients && recipe.missing_ingredients.length > 0 && (
            <>
              <h3 className="recipe-section-title" style={{ color: '#ea580c', borderColor: '#ea580c' }}>
                ⚠️ Pantry Staples Needed
              </h3>
              <ul>
                {recipe.missing_ingredients.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </>
          )}

          {Object.keys(macros).length > 0 && (
            <div className="nutrition-card">
              <h3 className="recipe-section-title">🥗 Nutrition Breakdown</h3>
              {Object.entries(macros).map(([key, value]) =>
                value && (
                  <div key={key} className="nutrition-row">
                    <span className="nutrition-label">{key}</span>
                    <span className="nutrition-value">{value}</span>
                  </div>
                )
              )}
            </div>
          )}

        </div>

        {/* RIGHT COLUMN — Instructions */}
        <div className="recipe-instructions-column">
          <h3 className="recipe-section-title">Instructions</h3>
          <ol className="instructions-list">
            {instructionsList.length > 0 ? (
              instructionsList.map((step, index) => (
                <li key={index} className="instruction-step">
                  <span className="step-number">{index + 1}</span>
                  <span className="step-text">{step}</span>
                </li>
              ))
            ) : (
              <li>Instructions not provided</li>
            )}
          </ol>
        </div>

      </div>
    </div>
  );
}

export default RecipeDisplay;
