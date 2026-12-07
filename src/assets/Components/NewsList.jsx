import NewsCard from "./NewsCard";

function NewsList({ articles, title }) {
  return (
    <section className="news-section">
      <h2>{title}</h2>
      <div className="news-grid">
        {articles.map((article) => (
          <NewsCard key={article.url} article={article} />
        ))}
      </div>
    </section>
  );
}

export default NewsList;
