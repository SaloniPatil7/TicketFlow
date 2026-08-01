import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getTicketById, updateTicket, deleteTicket } from "../api/api.js";
import StatusBadge from "./StatusBadge.jsx";

export default function TicketDetail() {
  const { ticket_id } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [status, setStatus] = useState("");
  const [noteText, setNoteText] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchTicket = async () => {
    try {
      const res = await getTicketById(ticket_id);
      setTicket(res.data);
      setStatus(res.data.status);
      setError("");
    } catch (err) {
      setError("Ticket not found.");
    }
  };

  useEffect(() => {
    fetchTicket();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ticket_id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateTicket(ticket_id, {
        status,
        notes: noteText || undefined,
      });
      setNoteText("");
      await fetchTicket();
    } catch (err) {
      setError("Failed to update ticket.");
    } finally {
      setSaving(false);
    }
  };

  if (error) {
    return (
      <div className="container">
        <div className="alert alert-danger">{error}</div>
        <Link to="/">Back to all tickets</Link>
      </div>
    );
  }

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Delete ticket ${ticket_id}? This cannot be undone.`
    );
    if (!confirmed) return;
    try {
      await deleteTicket(ticket_id);
      navigate("/");
    } catch (err) {
      setError("Failed to delete ticket.");
    }
  };

  if (!ticket) return <div className="container">Loading...</div>;

  return (
    <div className="container" style={{ maxWidth: "700px" }}>
      <Link to="/" className="d-block mb-3">
        &larr; Back to all tickets
      </Link>
      <div className="card mb-4">
        <div className="card-body">
          <h4 className="card-title d-flex justify-content-between align-items-center">
            <span>
              {ticket.ticket_id} <StatusBadge status={ticket.status} />
            </span>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={handleDelete}
            >
              Delete Ticket
            </button>
          </h4>
          <h5>{ticket.subject}</h5>
          <p className="text-muted mb-1">
            {ticket.customer_name} &lt;{ticket.customer_email}&gt;
          </p>
          <p>{ticket.description}</p>
          <small className="text-muted">
            Created: {new Date(ticket.created_at).toLocaleString()} | Updated:{" "}
            {new Date(ticket.updated_at).toLocaleString()}
          </small>
        </div>
      </div>

      <h5>Notes</h5>
      {ticket.notes?.length === 0 && <p className="text-muted">No notes yet.</p>}
      <ul className="list-group mb-4">
        {ticket.notes?.map((n, i) => (
          <li key={i} className="list-group-item">
            <div>{n.note_text}</div>
            <small className="text-muted">
              {new Date(n.created_at).toLocaleString()}
            </small>
          </li>
        ))}
      </ul>

      <h5>Update Ticket</h5>
      <form onSubmit={handleUpdate}>
        <div className="mb-3">
          <label className="form-label">Status</label>
          <select
            className="form-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Add Note</label>
          <textarea
            className="form-control"
            rows="3"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Optional note about this update..."
          />
        </div>
        <button className="btn btn-primary" type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save Update"}
        </button>
      </form>
    </div>
  );
}