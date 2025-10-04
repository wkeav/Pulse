import React from "react";
import "./NewsModal.css"; // optional CSS for styling

function NewsModal({ visible, onClose, articles }) {
  if (!visible) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <h2>Health & Policy News</h2>
        <div className="articles-list">
          {articles.length === 0 ? (
            <p>No news found for this location.</p>
          ) : (
            <ul>
              {articles.map((article, idx) => (
                <li key={idx} className="article-item">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {article.title}
                  </a>
                  <div className="article-meta">
                    <span>{article.source?.name || article.source}</span> |{" "}
                    <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default NewsModal;
