import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <div className="card">
      <h3>{book.title}</h3>
      <p><b>Author:</b> {book.author}</p>
      <p><b>Category:</b> {book.category}</p>
      <Link to={`/book/${book.id}`}>View Details →</Link>
    </div>
  );
}

export default BookCard;
