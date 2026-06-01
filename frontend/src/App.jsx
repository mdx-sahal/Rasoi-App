import React, { useState } from 'react';
import IngredientInput from './components/IngredientInput';
import RecipeDisplay from './components/RecipeDisplay';
import SavedRecipesDrawer from './components/SavedRecipesDrawer';
import BookmarkIcon from './components/BookmarkIcon';
import { generateRecipes } from './services/api';
import { useSavedRecipes } from './hooks/useSavedRecipes';

export default function App() {
  const [ingredients, setIngredients] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showSaved, setShowSaved] = useState(false);

  const { saved, saveRecipe, unsaveRecipe, isSaved } = useSavedRecipes();

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setRecipes([]);
    setSelectedRecipe(null);
    try {
      const list = await generateRecipes(ingredients);
      setRecipes(list);
    } catch (err) {
      setError(err.message || 'Something went wrong while reaching Ollama.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => setSelectedRecipe(null);

  return (
    <div style={{ width: '100%' }}>

      {/* ── LOGO ── */}
      <div className="logo-banner">
        <img src="/rasoi-logo.png" alt="Rasoi" className="logo-img" />
      </div>

      {/* ── SAVED RECIPES BUTTON ── */}
      <div className="saved-recipes-bar">
        <button
          className="saved-recipes-btn"
          onClick={() => setShowSaved(true)}
          title="My Cook Book"
        >
          <BookmarkIcon filled={saved.length > 0} size={18} />
          Saved
          {saved.length > 0 && (
            <span className="saved-badge">{saved.length}</span>
          )}
        </button>
      </div>

      {/* ── INPUT SECTION ── */}
      <div style={{ maxWidth: '620px', margin: '0 auto', padding: '0 24px' }}>
        <IngredientInput
          ingredients={ingredients}
          setIngredients={setIngredients}
          onGenerate={handleGenerate}
          isLoading={isLoading}
        />

        {error && (
          <div className="error-banner">{error}</div>
        )}
      </div>

      {/* ── RECIPE LIST ── */}
      {!selectedRecipe && recipes.length > 0 && (
        <div className="recipe-list-section">
          <h2 className="recipe-list-heading">Choose a Recipe</h2>
          <div className="recipe-cards-grid">
            {recipes.map((r, i) => (
              <div key={i} className="recipe-card-wrapper">
                <button
                  className="recipe-card"
                  onClick={() => setSelectedRecipe(r)}
                >
                  <div className="recipe-card-number">{i + 1}</div>
                  <div className="recipe-card-body">
                    <h3 className="recipe-card-name">{r.recipe_name}</h3>
                    <div className="recipe-card-meta">
                      <span>⏱ {r.estimated_time_minutes} mins</span>
                      {r.macro_breakdown?.calories && (
                        <span>🔥 {r.macro_breakdown.calories} cal</span>
                      )}
                    </div>
                    <p className="recipe-card-preview">
                      {r.ingredients?.slice(0, 3).join(', ')}
                      {r.ingredients?.length > 3 ? ` +${r.ingredients.length - 3} more` : ''}
                    </p>
                  </div>
                  <span className="recipe-card-arrow">→</span>
                </button>

                {/* Save toggle — icon only */}
                <button
                  className={`card-save-btn ${isSaved(r.recipe_name) ? 'card-save-btn--saved' : ''}`}
                  onClick={() => isSaved(r.recipe_name) ? unsaveRecipe(r.recipe_name) : saveRecipe(r)}
                  title={isSaved(r.recipe_name) ? 'Remove from saved' : 'Save recipe'}
                >
                  <BookmarkIcon filled={isSaved(r.recipe_name)} size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── FULL RECIPE VIEW ── */}
      {selectedRecipe && (
        <div style={{ width: '100%' }}>
          <div style={{ maxWidth: '620px', margin: '0 auto', padding: '0 24px' }}>
            <button className="back-btn" onClick={handleBack}>
              ← Back to options
            </button>
          </div>
          <RecipeDisplay
            recipe={selectedRecipe}
            isSaved={isSaved(selectedRecipe.recipe_name)}
            onSave={() => saveRecipe(selectedRecipe)}
            onUnsave={() => unsaveRecipe(selectedRecipe.recipe_name)}
          />
        </div>
      )}

      {/* ── SAVED RECIPES DRAWER ── */}
      {showSaved && (
        <SavedRecipesDrawer
          saved={saved}
          unsaveRecipe={unsaveRecipe}
          onClose={() => setShowSaved(false)}
        />
      )}

    </div>
  );
}