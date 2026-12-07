import { useEffect, useState } from "react";
import Footer from "./assets/Components/footer";
import Navbar from "./assets/Components/Navbar";
import NewsList from "./assets/Components/NewsList";
import SearchBar from "./assets/Components/SearchBar";
import "./App.css";

function App() {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("general");
  const [search, setSearch] = useState("");
  const [searchedFor, setSearchedFor] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const apiKey = import.meta.env.VITE_NEWS_API_KEY;

  useEffect(() => {
    async function getNews() {
      if (!apiKey) {
        setError("Add your NewsAPI key to the .env file to load news.");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");

      try {
        const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}`;
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok || data.status === "error") {
          throw new Error(data.message || "Could not load news.");
        }

        setArticles(data.articles || []);
      } catch (error) {
        setArticles([]);
        setError(error.message || "Could not load news. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    getNews();
  }, [category, apiKey]);

  async function searchNews(event) {
    event.preventDefault();
    const keyword = search.trim();

    if (!keyword) {
      setError("Enter a keyword to search.");
      return;
    }

    if (!apiKey) {
      setError("Add your NewsAPI key to the .env file to search news.");
      return;
    }

    setLoading(true);
    setError("");
    setIsSearching(true);
    setSearchedFor(keyword);

    try {
      const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(keyword)}&language=en&sortBy=publishedAt&apiKey=${apiKey}`;
      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok || data.status === "error") {
        throw new Error(data.message || "Could not search news.");
      }

      setArticles(data.articles || []);
    } catch (error) {
      setArticles([]);
      setError(error.message || "Could not search news. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function chooseCategory(newCategory) {
    setCategory(newCategory);
    setSearch("");
    setSearchedFor("");
    setIsSearching(false);
  }

  return (
    <div className="app">
      <Navbar
        selectedCategory={category}
        onSelectCategory={chooseCategory}
      />

      <main className="container">
        <section className="welcome">
          <p className="eyebrow">YOUR DAILY BRIEFING</p>
          <h1>News worth knowing.</h1>
          <p>Catch up on the stories shaping today.</p>
        </section>

        <SearchBar
          search={search}
          setSearch={setSearch}
          onSearch={searchNews}
        />

        {loading && (
          <p className="message" role="status">Loading news...</p>
        )}
        {!loading && error && (
          <p className="message error" role="alert">
            {error}
          </p>
        )}
        {!loading && !error && articles.length === 0 && (
          <p className="message" role="status">
            No articles found. Try another category or keyword.
          </p>
        )}

        {!loading && !error && articles.length > 0 && (
          <NewsList
            articles={articles}
            title={
              isSearching
                ? `Search results for "${searchedFor}"`
                : `${category} news`
            }
          />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
