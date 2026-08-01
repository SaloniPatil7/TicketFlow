import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          Support CRM
        </Link>
        <Link className="btn btn-light btn-sm" to="/new">
          + New Ticket
        </Link>
      </div>
    </nav>
  );
}
