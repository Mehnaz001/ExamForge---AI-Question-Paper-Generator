from langchain_community.document_loaders import (
    PyMuPDFLoader,
    Docx2txtLoader,
    TextLoader
)

def load_document(file_path:str):
    # PDF
    if file_path.endswith(".pdf"):
        loader = PyMuPDFLoader(file_path)

    # DOCX
    elif file_path.endswith(".docx"):
        loader = Docx2txtLoader(file_path)

    # TXT
    elif file_path.endswith(".txt"):
        loader = TextLoader(file_path, encoding="utf-8")

    else:
        raise ValueError("Unsupported file format")

    documents = loader.load()

    return documents