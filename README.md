# Rasoi 🍳

> AI-powered recipe generator — tell it what's in your fridge and get 3 delicious recipe options instantly.

## ✨ Features

- 🤖 **Local AI** — runs entirely on your machine via [Ollama](https://ollama.com) (`llama3.2`)
- 🍽️ **3 Recipe Options** — generates 3 distinct recipes (stir-fry, baked, stew) from your ingredients
- 📚 **My Cook Book** — save your favourite recipes, persisted in browser localStorage
- 🥗 **Nutrition Breakdown** — macro info (protein, carbs, fat, calories) per recipe
- 🎨 **Premium UI** — Fraunces serif, culinary pattern, dark green aesthetic

## 🗂 Project Structure

```
Rasoi/
├── backend/                  # FastAPI + Ollama
│   ├── app/
│   │   ├── main.py           # API routes
│   │   ├── schemas.py        # Pydantic models
│   │   └── services.py       # Ollama LLM calls
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/                 # React + Vite
│   ├── public/
│   │   ├── rasoi-logo.png    # App logo
│   │   └── pattern.svg       # Culinary background pattern
│   ├── src/
│   │   ├── components/       # UI components
│   │   ├── hooks/            # useSavedRecipes
│   │   └── services/         # API client
│   └── package.json
└── docker-compose.yml
```

## 🚀 Getting Started

### Prerequisites
- [Node.js 18+](https://nodejs.org)
- [Python 3.11+](https://python.org)
- [Ollama](https://ollama.com) installed and running locally

### 1. Start Ollama
```bash
ollama serve
# The app will auto-pull llama3.2 on first recipe generation
```

### 2. Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** (or whichever port Vite picks).

### Docker (alternative)
```bash
docker-compose up --build
```

## ⚙️ Environment Variables

| Variable | Default | Description |
|---|---|---|
| `OLLAMA_HOST` | `http://localhost:11434` | Ollama API endpoint |
| `VITE_API_URL` | `http://127.0.0.1:8000/api/v1` | Backend API URL |

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, Vanilla CSS |
| Backend | FastAPI, Pydantic v2, Uvicorn |
| AI | Ollama (`llama3.2`) — 100% local |
| Fonts | Fraunces, Montserrat, Inter |
