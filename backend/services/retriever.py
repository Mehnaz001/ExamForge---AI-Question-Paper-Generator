def retrieve_relevant_chunks(vector_store, query: str, subject: str) -> str:
    
    # Multi-query retrieval: search for different aspects separately
    # so you get broad syllabus coverage, not just 6 chunks on one topic
    sub_queries = [
        f"{subject} syllabus units modules topics overview",
        f"{subject} core concepts theories fundamentals",
        f"{subject} applications examples practical components",
    ]

    seen = set()
    all_docs = []

    for q in sub_queries:
        docs = vector_store.similarity_search(q, k=6)  # 6 per sub-query = 18 total
        for doc in docs:
            # Deduplicate by content hash
            content_hash = hash(doc.page_content.strip())
            if content_hash not in seen:
                seen.add(content_hash)
                all_docs.append(doc)

    if not all_docs:
        return "No relevant content found in the uploaded syllabus."

    # Format with clear chunk boundaries for the LLM
    context_parts = [
        f"[Chunk {i+1}]\n{doc.page_content.strip()}"
        for i, doc in enumerate(all_docs)
    ]

    return "\n\n---\n\n".join(context_parts)