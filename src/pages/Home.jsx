import { Link } from "react-router-dom";

function Home() {
  const categories = ["Fiction", "Non-Fiction", "Sci-Fi"];

  return (
    <div className="container">
      <h1>Welcome to the Online Library 📚</h1>
      <p style={{ marginTop: "10px", color: "#555" }}>
        Discover books across different categories and expand your knowledge.
      </p>

      <h2 style={{ marginTop: "30px" }}>Categories</h2>

      <div className="categories">
        {categories.map((cat) => (
          <div className="category-card" key={cat}>
            <Link to={`/books/${cat}`}>{cat}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
