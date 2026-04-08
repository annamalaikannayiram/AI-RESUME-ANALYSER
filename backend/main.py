from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from .game_ai import generate_quest

app = FastAPI(title="Career Quest AI Engine")

# Allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For dev purposes
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CharacterStats(BaseModel):
    skills: str
    levels: str
    goal: str
    time: str

@app.post("/api/generate-quest")
async def create_quest(stats: CharacterStats):
    try:
        # In a real app, this calls the LLM. Here we use our logic.
        quest_data = generate_quest(stats)
        return {"status": "success", "data": quest_data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/")
def read_root():
    return {"message": "Game Master API is running."}
