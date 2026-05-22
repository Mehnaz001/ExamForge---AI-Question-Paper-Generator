from groq import Groq
from dotenv import load_dotenv
import os
import json
import re

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def generate_question_paper(
    context,
    subject,
    exam_type,
    difficulty,
    question_types
):
    prompt = f"""
You are an expert university question paper generator.

Generate a COMPLETE EXAM QUESTION PAPER in STRICT JSON format.

CRITICAL RULES:
- Use ONLY the provided context/syllabus
- EVERY MCQ must have exactly 4 meaningful answer options (not A/B/C/D as text, but actual content)
- Each MCQ option must be a real, plausible answer — never placeholder letters
- NEVER repeat the same question or concept twice
- Cover DIFFERENT topics from the syllabus for each question
- Each question must test a DIFFERENT concept
- If count = 0 for a type, skip that section entirely
- Return ONLY valid JSON, no extra text, no markdown, no backticks

MCQ OPTION EXAMPLE (CORRECT):
"options": [
  (a) Transport Layer
(b) Network Layer
(c) Session Layer
(d) Presentation Layer
]

MCQ OPTION EXAMPLE (WRONG - NEVER DO THIS):
"options": ["A", "B", "C", "D"]

MCQ OPTION RULES:
- Each option must be SHORT (2-6 words maximum)
- Never write full sentences as options
- Options should be crisp and scannable

CORRECT:  "options": ["Flow control", "Error detection", "Routing", "Segmentation"]
WRONG:    "options": ["It is used to control the flow of data between nodes", ...]

DIFFICULTY LEVEL: {difficulty}

OUTPUT FORMAT (strict):
{{
  "title": "{subject}",
  "examType": "{exam_type}",
  "difficulty": "{difficulty}",
  "sections": [
    {{
      "title": "Section Name",
      "questions": [
        {{
          "text": "Full question text?",
          "marks": 1,
          "options": ["Option 1", "Option 2", "Option 3", "Option 4"]
        }}
      ]
    }}
  ]
}}

For non-MCQ questions, omit the "options" field entirely.

SYLLABUS CONTEXT:
{context}

QUESTION TYPES CONFIG:
{question_types}

Generate a university-level, topic-diverse question paper now.
"""

    # Use a more capable model
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",  # Much better than 8b for structured output
        messages=[
            {
                "role": "system",
                "content": (
                    "You are a JSON-only responder. "
                    "Output raw JSON with no markdown, no backticks, no extra text. "
                    "Every MCQ must have 4 real, meaningful answer options — never placeholder letters."
                )
            },
            {"role": "user", "content": prompt}
        ],
        temperature=0.5,      # slightly higher = more topic diversity
        max_tokens=4000       # 8b + 2500 was cutting responses short too
    )

    raw_output = response.choices[0].message.content.strip()

    print("\n========== GROQ RAW OUTPUT ==========\n")
    print(raw_output)

    # Strip markdown code fences if model wraps in ```json ... ```
    cleaned = re.sub(r"^```(?:json)?\s*|\s*```$", "", raw_output, flags=re.MULTILINE).strip()

    try:
        parsed = json.loads(cleaned)
        return parsed

    except json.JSONDecodeError as e:
        print(f"\n[JSON PARSE ERROR]: {e}")
        return {
            "error": "Invalid JSON from model",
            "raw_output": raw_output
        }