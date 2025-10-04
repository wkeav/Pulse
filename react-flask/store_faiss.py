import numpy as np
import json
import os
from sklearn.metrics.pairwise import cosine_similarity

DIM = 384  # e5-small-v2 embedding dimension
INDEX_PATH = "rag.index"
META_PATH = "rag.meta.json"

# Global variables - using simple numpy arrays instead of FAISS
vectors = np.array([]).reshape(0, DIM)
meta = []

def load():
    """Load existing index and metadata from disk."""
    global vectors, meta
    if os.path.exists(INDEX_PATH + ".npy"):
        vectors = np.load(INDEX_PATH + ".npy")
        print(f"Loaded {len(vectors)} vectors from disk")
    
    if os.path.exists(META_PATH):
        with open(META_PATH, 'r') as f:
            meta[:] = json.load(f)
        print(f"Loaded {len(meta)} metadata entries from disk")

def save():
    """Save index and metadata to disk."""
    if len(vectors) > 0:
        np.save(INDEX_PATH + ".npy", vectors)
    
    with open(META_PATH, 'w') as f:
        json.dump(meta, f, indent=2, default=str)
    
    print(f"Saved {len(vectors)} vectors and {len(meta)} metadata entries")

def add(rows, vecs):
    """Add new documents and their embeddings to the store."""
    global vectors, meta
    vectors = np.vstack([vectors, vecs]) if len(vectors) > 0 else vecs
    meta.extend(rows)
    save()

def topk(qvec, k=6):
    """Retrieve top-k most similar documents using cosine similarity."""
    if len(vectors) == 0:
        return []
    
    # Calculate cosine similarities
    similarities = cosine_similarity(qvec.reshape(1, -1), vectors)[0]
    
    # Get top-k indices
    top_indices = np.argsort(similarities)[::-1][:k]
    
    return [(float(similarities[i]), meta[i]) for i in top_indices]