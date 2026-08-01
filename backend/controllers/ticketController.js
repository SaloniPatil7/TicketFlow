import Ticket from "../models/Ticket.js";
import asyncWrap from "../utils/asyncHandler.js";
import CustomError from "../utils/CustomError.js";

// POST /api/tickets
export const createTicket = asyncWrap(async (req, res) => {
  const { customer_name, customer_email, subject, description } = req.body;

  if (!customer_name || !customer_email || !subject || !description) {
    throw new CustomError("All fields are required", 400);
  }

  const ticket = await Ticket.create({
    customer_name,
    customer_email,
    subject,
    description,
  });

  res.status(201).json({
    ticket_id: ticket.ticket_id,
    created_at: ticket.created_at,
  });
});

// GET /api/tickets?status=Open&search=term
export const getTickets = asyncWrap(async (req, res) => {
  const { status, search } = req.query;
  const query = {};

  if (status) query.status = status;

  if (search) {
    const regex = new RegExp(search, "i");
    query.$or = [
      { ticket_id: regex },
      { customer_name: regex },
      { customer_email: regex },
      { subject: regex },
      { description: regex },
    ];
  }

  const tickets = await Ticket.find(query)
    .sort({ created_at: -1 })
    .select("ticket_id customer_name subject status created_at");

  res.status(200).json(tickets);
});


// GET /api/tickets/:ticket_id
export const getTicketById = asyncWrap(async (req, res) => {
  const ticket = await Ticket.findOne({
    ticket_id: req.params.ticket_id,
  });

  if (!ticket) {
    throw new CustomError("Ticket not found", 404);
  }

  res.status(200).json(ticket);
});

// DELETE /api/tickets/:ticket_id
export const deleteTicket = asyncWrap(async (req, res) => {
  const ticket = await Ticket.findOneAndDelete({
    ticket_id: req.params.ticket_id,
  });

  if (!ticket) {
    throw new CustomError("Ticket not found", 404);
  }

  res.status(200).json({
    success: true,
    deleted_ticket_id: ticket.ticket_id,
  });
});

// PUT /api/tickets/:ticket_id
export const updateTicket = asyncWrap(async (req, res) => {
  const { status, notes } = req.body;

  const ticket = await Ticket.findOne({
    ticket_id: req.params.ticket_id,
  });

  if (!ticket) {
    throw new CustomError("Ticket not found", 404);
  }

  if (status) ticket.status = status;

  if (notes) {
    ticket.notes.push({
      note_text: notes,
    });
  }

  await ticket.save();

  res.status(200).json({
    success: true,
    updated_at: ticket.updated_at,
  });
});