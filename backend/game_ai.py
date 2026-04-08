import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

# Load environment variables (API Key)
load_dotenv()
api_key = os.environ.get("GEMINI_API_KEY", "")
if api_key:
    genai.configure(api_key=api_key)

def build_prompt(stats):
    return f"""
You are an advanced AI Career Mentor and Game Designer.

Create a personalized gamified learning journey.

USER:
Skills: {stats.skills}
Skill Levels: {stats.levels}
Career Goal: {stats.goal}
Time Availability: {stats.time}

---

Return ONLY valid JSON.

Structure:

{{
  "title": "Game title",
  "overview": "short intro",

  "levels": [
    {{
      "id": number,
      "name": "creative level name",
      "difficulty": "Beginner/Intermediate/Advanced",
      "mentor": "Sundar Pichai or Bill Gates or Elon Musk",
      "skills_to_learn": ["skills"],
      "missions": [
        "practical task",
        "project task"
      ],
      "xp": number,
      "badge": "cool badge name"
    }}
  ],

  "final_boss": {{
    "name": "Final Boss Level",
    "mentor": "Elon Musk",
    "challenge": "real-world project based on career goal",
    "missions": [
      "build project",
      "deploy project",
      "add advanced feature"
    ],
    "xp": number,
    "badge": "ultimate badge"
  }}
}}

Rules:
- Make it dynamic based on career goal
- Do NOT repeat same content
- Missions must be real-world tasks
- XP increases per level
- Make it feel like a game
- Output ONLY JSON (no explanation)
"""

def generate_quest(stats):
    """
    Calls the Google Gemini API to dynamically generate the quest JSON.
    """
    if not api_key:
        raise ValueError("GEMINI_API_KEY is not set in the .env file.")

    prompt = build_prompt(stats)
    
    # Use gemini-1.5-flash for fast and intelligent JSON generation
    model = genai.GenerativeModel('gemini-1.5-flash', generation_config={"response_mime_type": "application/json"})
    
    response = model.generate_content(prompt)
    
    try:
        # Load the returned JSON text into a dictionary
        quest_data = json.loads(response.text)
        return quest_data
    except Exception as e:
        print(f"Error parsing Gemini response: {e}")
        print("Raw response:", response.text)
        raise e
