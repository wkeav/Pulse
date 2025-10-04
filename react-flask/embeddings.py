from sentence_transformers import SentenceTransformer

# Initialize the model once
_model = SentenceTransformer("intfloat/e5-small-v2")  # fast & good

def embed(texts):
    """
    Generate embeddings for a list of texts.
    
    Args:
        texts: List of strings to embed
        
    Returns:
        numpy array of normalized embeddings
    """
    return _model.encode(texts, normalize_embeddings=True)