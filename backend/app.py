from fastapi import FastAPI,UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import os
import shutil
import json
from services.document_loader import load_document
from services.chunk_service import chunk_documents
from services.vector_store import create_vector_store
from services.retriever import retrieve_relevant_chunks
from services.llm_service import generate_question_paper


app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Folder to store files
TEMP_FOLDER = "temp"
os.makedirs(TEMP_FOLDER, exist_ok=True)

@app.get('/')
def root():
    return {"message":"Backend is running"}

@app.post('/generate')
async def generate_paper(
    syllabus:UploadFile=File(...),
    subject: str = Form(...),
    examType: str = Form(...),
    difficultyMix: str = Form(...),
    questionTypes: str = Form(...)
):
    file_path = f"{TEMP_FOLDER}/{syllabus.filename}"

    try:
        # save uploaded file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(syllabus.file, buffer)

        # Load the document
        documents = load_document(file_path)

        # Chunk the document
        chunks = chunk_documents(documents)

        # Embedding and storing
        vector_store = create_vector_store(chunks)

        # Formatting query to retrieve relevant context
        question_types = json.loads(questionTypes)
        query = f"""
Subject: {subject}
Exam Type: {examType}
Difficulty: {difficultyMix}
Question Types: {question_types}
"""
        # Retrieving relevant chunks from vectordb
        context = retrieve_relevant_chunks(vector_store, query,subject)

        # Generating question paper
        generated_paper = generate_question_paper(
            context=context,
            subject=subject,
            exam_type=examType,
            difficulty=difficultyMix,
            question_types=question_types
        )

        return {
            "success": True,
            "paper": generated_paper
        }

    finally:
        # Delete file after request 
        if os.path.exists(file_path):
            os.remove(file_path)