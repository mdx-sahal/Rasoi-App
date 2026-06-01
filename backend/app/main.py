from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from .schemas import RecipeRequest, RecipeListResponse
from .services import generate_recipes_from_ingredients

app = FastAPI(
    title="Rasoi API",
    version="2.0.0"
)

# Enable CORS for frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post(
    "/api/v1/recipes/generate",
    response_model=RecipeListResponse,
    status_code=status.HTTP_200_OK,
    summary="Generate 3 recipe options via Ollama"
)
async def get_recipes(payload: RecipeRequest):
    if not payload.ingredients:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Ingredient list cannot be empty."
        )
    try:
        result = generate_recipes_from_ingredients(payload)
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Local AI generation failed: {str(e)}"
        )