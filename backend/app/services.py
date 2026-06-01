import os
import ollama
from .schemas import RecipeResponse, RecipeRequest, RecipeListResponse

OLLAMA_HOST = os.getenv("OLLAMA_HOST", "http://localhost:11434")
ollama_client = ollama.Client(host=OLLAMA_HOST)

# Cuisine styles to make the 3 recipes meaningfully different
CUISINE_HINTS = [
    "Make it a quick stir-fry or pan dish.",
    "Make it a baked or oven-roasted dish.",
    "Make it a soup, stew, or one-pot dish.",
]

def _ensure_model(model_name: str):
    """Pull the model if it is not already available."""
    try:
        ollama_client.show(model_name)
    except Exception:
        print(f"Model '{model_name}' not found. Pulling now...")
        try:
            ollama_client.pull(model_name)
            print(f"Model '{model_name}' pulled successfully.")
        except Exception as pull_err:
            print(f"Failed to pull model: {pull_err}")


def _generate_single_recipe(ingredients_list: str, cuisine_hint: str, model_name: str) -> RecipeResponse:
    """Call Ollama once and return a single validated RecipeResponse."""
    system_prompt = (
        "You are a professional chef. Generate a delicious recipe in strict JSON format. "
        "You MUST populate ALL fields:\n"
        "- recipe_name: a creative dish name.\n"
        "- estimated_time_minutes: total cook time as an integer.\n"
        "- ingredients: a FULL list of ALL ingredients with quantities. MUST NOT be empty.\n"
        "- missing_ingredients: only pantry staples used that weren't listed (e.g. salt, oil).\n"
        "- step_by_step_instructions: clear cooking steps as a list.\n"
        "- macro_breakdown: dict with EXACTLY these lowercase keys: "
        "'protein', 'carbohydrates', 'fat', 'calories' with string values like '35g'."
    )

    user_prompt = (
        f"Ingredients I have: {ingredients_list}. "
        f"Generate ONE complete recipe. {cuisine_hint}"
    )

    response = ollama_client.chat(
        model=model_name,
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user",   "content": user_prompt},
        ],
        format=RecipeResponse.model_json_schema(),
    )

    return RecipeResponse.model_validate_json(response["message"]["content"])


def generate_recipes_from_ingredients(data: RecipeRequest) -> RecipeListResponse:
    model_name = "llama3.2"
    _ensure_model(model_name)

    ingredients_list = ", ".join(data.ingredients)

    recipes = []
    for hint in CUISINE_HINTS:
        recipe = _generate_single_recipe(ingredients_list, hint, model_name)
        recipes.append(recipe)

    return RecipeListResponse(recipes=recipes)