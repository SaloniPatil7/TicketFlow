import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { getTickets } from "../api/api.js";
import StatusBadge from "./StatusBadge.jsx";

export default function TicketList() {
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTickets = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (status) params.status = status;
      const res = await getTickets(params);
      setTickets(res.data);
      setError("");
    } catch (err) {
      setError("Failed to load tickets. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, [search, status]);

  useEffect(() => {
    const timer = setTimeout(fetchTickets, 300); // debounce search-as-you-type
    return () => clearTimeout(timer);
  }, [fetchTickets]);

  return (
    <div className="container">
      <h2 className="mb-3">All Tickets</h2>

      <div className="row mb-3 g-2">
        <div className="col-md-8">
          <input
            className="form-control"
            placeholder="Search by name, ID, email, or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {loading ? (
        <p>Loading...</p>
      ) : tickets.length === 0 ? (
        <p className="text-muted">No tickets found.</p>
      ) : (
        <table className="table table-hover align-middle">
          <thead>
            <tr>
              <th>Ticket ID</th>
              <th>Customer</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr key={t.ticket_id}>
                <td>
                  <Link to={`/tickets/${t.ticket_id}`}>{t.ticket_id}</Link>
                </td>
                <td>{t.customer_name}</td>
                <td>{t.subject}</td>
                <td>
                  <StatusBadge status={t.status} />
                </td>
                <td>{new Date(t.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
