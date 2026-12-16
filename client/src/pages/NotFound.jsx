import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="wrap section">
      <h1>Page not found</h1>
      <p className="lead">That address doesn’t match any tool. <Link to="/">See all tools</Link></p>
    </div>
  );
}
