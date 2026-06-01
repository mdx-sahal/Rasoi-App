const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/v1';

export const generateRecipes = async (ingredients) => {
  try {
    const response = await fetch(`${API_BASE_URL}/recipes/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ingredients }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Failed to generate recipes');
    }

    const data = await response.json();
    // API returns { recipes: [...] }
    return data.recipes || [];
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};