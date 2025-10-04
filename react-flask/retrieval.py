from datetime import datetime, timezone
import numpy as np
from embeddings import embed
from store_faiss import topk

def retrieve(query, k=6, alpha=0.15):
    q = embed([query])[0]
    cand = topk(q, k=24)
    now = datetime.now(timezone.utc)
    def score(sim, r):
        ts = r.get("published_at")
        days = None
        if ts:
            if ts.tzinfo is None: ts=ts.replace(tzinfo=timezone.utc)
            days = max(1, (now - ts).days)
        freshness = np.exp(-alpha * (0 if days is None else days/30.0))
        return 0.7*sim + 0.3*freshness
    ranked = sorted(cand, key=lambda x: score(x[0], x[1]), reverse=True)
    return [r for _, r in ranked[:k]]