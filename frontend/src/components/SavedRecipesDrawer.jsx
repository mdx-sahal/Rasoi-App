import React from 'react';
import RecipeDisplay from './RecipeDisplay';

export default function SavedRecipesDrawer({ saved, unsaveRecipe, onClose }) {
  const [viewing, setViewing] = React.useState(null);

  const handleClose = () => {
    setViewing(null);
    onClose();
  };

  return (
    /* Backdrop */
    <div className="drawer-backdrop" onClick={handleClose}>
      {/* Panel — stop click propagating to backdrop */}
      <div className="drawer-panel" onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="drawer-header">
          {viewing ? (
            <button className="drawer-back-btn" onClick={() => setViewing(null)}>
              ← Back
            </button>
          ) : (
            <h2 className="drawer-title">My Cook Book</h2>
          )}
          <button className="drawer-close-btn" onClick={handleClose} aria-label="Close">✕</button>
        </div>

        {/* Content */}
        <div className="drawer-body">
          {viewing ? (
            /* Full recipe detail inside drawer */
            <div className="drawer-recipe-detail">
              <RecipeDisplay
                recipe={viewing}
                isSaved={true}
                onSave={() => {}}
                onUnsave={() => {
                  unsaveRecipe(viewing.recipe_name);
                  setViewing(null);
                }}
              />
            </div>
          ) : saved.length === 0 ? (
            <div className="drawer-empty">
              <span className="drawer-empty-icon">🍽️</span>
              <p>No saved recipes yet.</p>
              <p>Generate recipes and save your favourites!</p>
            </div>
          ) : (
            <div className="drawer-list">
              {saved.map((recipe, i) => (
                <div key={i} className="drawer-card">
                  <button
                    className="drawer-card-main"
                    onClick={() => setViewing(recipe)}
                  >
                    <div className="drawer-card-info">
                      <h3 className="drawer-card-name">{recipe.recipe_name}</h3>
                      <div className="drawer-card-meta">
                        <span>⏱ {recipe.estimated_time_minutes} mins</span>
                        {recipe.macro_breakdown?.calories && (
                          <span>🔥 {recipe.macro_breakdown.calories}</span>
                        )}
                      </div>
                      <p className="drawer-card-preview">
                        {recipe.ingredients?.slice(0, 3).join(', ')}
                        {recipe.ingredients?.length > 3 ? ` +${recipe.ingredients.length - 3} more` : ''}
                      </p>
                    </div>
                    <span className="drawer-card-arrow">→</span>
                  </button>
                  <button
                    className="drawer-unsave-btn"
                    onClick={() => unsaveRecipe(recipe.recipe_name)}
                    title="Remove from saved"
                  >
                    🗑
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
