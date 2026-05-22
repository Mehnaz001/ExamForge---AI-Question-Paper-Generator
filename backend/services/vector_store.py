from sentence_transformers import SentenceTransformer
from langchain_community.vectorstores import Chroma


# Load embedding model (raw SentenceTransformer)
model = SentenceTransformer("all-mpnet-base-v2") #Hugging face embedding model


# Custom embedding wrapper for Chroma
class SentenceTransformerEmbeddings:
    def __init__(self, model):
        self.model = model

    def embed_documents(self, texts):
        return self.model.encode(texts).tolist()

    def embed_query(self, text):
        return self.model.encode(text).tolist()


embedding_model = SentenceTransformerEmbeddings(model)


def create_vector_store(chunks):

    vector_store = Chroma.from_documents(
        documents=chunks,
        embedding=embedding_model
    )

    return vector_store