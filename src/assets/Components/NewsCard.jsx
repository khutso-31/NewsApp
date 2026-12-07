function NewsCard({ article }) {
  return (
    <article className="news-card">
      {article.urlToImage ? (
        <img
          className="news-image"
          src={article.urlToImage}
          alt={article.title}
          loading="lazy"
        />
      ) : (
        <div className="news-image image-placeholder">DailyNews</div>
      )}
      <div className="news-card-content">
        <time className="news-date" dateTime={article.publishedAt}>
          {new Date(article.publishedAt).toLocaleDateString()}
        </time>
        <h3>{article.title}</h3>
        <p className="news-card-description">
          {article.description || "No description is available for this article."}
        </p>
        <a
          className="read-link"
          href={article.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Read article: ${article.title}`}
        >
          Read more
        </a>
      </div>
    </article>
  );
}

export default NewsCard;
