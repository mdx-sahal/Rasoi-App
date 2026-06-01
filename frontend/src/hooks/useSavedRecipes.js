import { useState, useCallback } from 'react';

const STORAGE_KEY = 'rasoi_saved_recipes';

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

export function useSavedRecipes() {
  const [saved, setSaved] = useState(load);

  const saveRecipe = useCallback((recipe) => {
    setSaved(prev => {
      if (prev.some(r => r.recipe_name === recipe.recipe_name)) return prev;
      const next = [{ ...recipe, savedAt: Date.now() }, ...prev];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const unsaveRecipe = useCallback((recipeName) => {
    setSaved(prev => {
      const next = prev.filter(r => r.recipe_name !== recipeName);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isSaved = useCallback((recipeName, savedList) => {
    return (savedList || saved).some(r => r.recipe_name === recipeName);
  }, [saved]);

  return { saved, saveRecipe, unsaveRecipe, isSaved };
}
