import httpx, datetime as dt
from embeddings import embed
from store_faiss import add
from textwrap import wrap

def _rows_from(title, url, seen, text, source, external_id):
    chunks = wrap(text, 1200)
    ts = None
    try:
        if seen and len(seen) >= 8: ts = dt.datetime.strptime(seen[:14], "%Y%m%d%H%M%S")
    except: pass
    rows=[{"title":title or "", "url":url, "published_at": ts, "chunk":c,
           "source":source, "external_id":external_id} for c in chunks if c.strip()]
    vecs = embed([r["chunk"] for r in rows])
    add(rows, vecs)

def ingest_gdelt():
    p = {"query": '("heart disease" OR cardiology) AND (policy OR grant OR NIH OR AHA)',
         "mode":"ArtList","maxrecords":50,"format":"JSON"}
    r = httpx.get("https://api.gdeltproject.org/api/v2/doc/doc", params=p, timeout=30)
    r.raise_for_status()
    for a in r.json().get("articles", []):
        text = " ".join(filter(None, [a.get("title",""), a.get("snippet","")]))
        _rows_from(a.get("title"), a.get("url"), a.get("seendate"), text, "gdelt", a.get("url"))

def ingest_pubmed():
    es = httpx.get("https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi",
                   params={"db":"pubmed","term":"heart disease policy funding","retmode":"json","retmax":50}, timeout=30).json()
    ids = ",".join(es["esearchresult"].get("idlist", []))
    if not ids: return
    sm = httpx.get("https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi",
                   params={"db":"pubmed","id":ids,"retmode":"json"}, timeout=30).json()
    for k,v in sm["result"].items():
        if k=="uids": continue
        title=v.get("title",""); url=f"https://pubmed.ncbi.nlm.nih.gov/{k}/"
        txt = " | ".join(filter(None,[v.get("title",""), v.get("source",""), v.get("pubdate","")]))
        _rows_from(title, url, None, txt, "pubmed", k)

def ingest_all():
    """Ingest data from all sources."""
    print("Starting data ingestion...")
    ingest_gdelt()
    print("GDELT ingestion completed")
    ingest_pubmed()
    print("PubMed ingestion completed")
    print("All ingestion completed!")