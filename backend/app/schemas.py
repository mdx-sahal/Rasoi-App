from pydantic import BaseModel, Field
from typing import List, Dict

class RecipeRequest(BaseModel):
    ingredients: List[str] = Field(..., example=["chicken breast", "onion", "garlic", "spinach"])

class RecipeResponse(BaseModel):
    recipe_name: str = Field(..., description="A creative name for the dish.")
    estimated_time_minutes: int = Field(..., description="Total preparation and cooking time.")
    ingredients: List[str] = Field(..., description="Complete list of ingredients with quantities needed for this recipe.")
    missing_ingredients: List[str] = Field(..., description="Staples or minor ingredients needed but not provided (e.g., salt, olive oil).")
    step_by_step_instructions: List[str] = Field(..., description="Numbered, clear cooking instructions.")
    macro_breakdown: Dict[str, str] = Field(..., description="Estimated Protein, Carbs, and Fats per serving (e.g., {'Protein': '35g'}).")

class RecipeListResponse(BaseModel):
    recipes: List[RecipeResponse] = Field(..., description="A list of exactly 3 distinct recipe options.")