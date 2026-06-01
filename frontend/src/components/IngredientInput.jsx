import React, { useState } from 'react';

export default function IngredientInput({ ingredients, setIngredients, onGenerate, isLoading }) {
  const [input, setInput] = useState('');

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addIngredient();
    }
  };

  const addIngredient = () => {
    const trimmed = input.trim().replace(/,$/, '');
    if (trimmed && !ingredients.includes(trimmed)) {
      setIngredients([...ingredients, trimmed]);
      setInput('');
    }
  };

  const removeIngredient = (indexToRemove) => {
    setIngredients(ingredients.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="ingredient-section">
      <h3 className="ingredient-label">What's in your fridge?</h3>

      {/* Rounded pill search bar */}
      <div className="search-bar-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          placeholder="e.g., chicken, eggs, spinach..."
          className="search-input"
        />
        {input.trim() && (
          <button className="search-add-btn" onClick={addIngredient} type="button">
            Add
          </button>
        )}
      </div>

      {/* Tags */}
      {ingredients.length > 0 && (
        <div className="tags-row">
          {ingredients.map((item, index) => (
            <span key={index} className="ingredient-tag">
              {item}
              <button
                onClick={() => removeIngredient(index)}
                className="tag-remove"
                aria-label={`Remove ${item}`}
              >×</button>
            </span>
          ))}
        </div>
      )}

      <button
        onClick={onGenerate}
        disabled={isLoading || ingredients.length === 0}
        className="generate-btn"
      >
        {isLoading ? (
          <span className="btn-loading">
            <span className="spinner" />
            Generating recipes...
          </span>
        ) : (
          '✨ Generate Recipe'
        )}
      </button>
    </div>
  );
}