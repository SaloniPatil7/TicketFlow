import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/tickets";

export const getTickets = (params) => axios.get(API_URL, { params });
export const getTicketById = (ticketId) => axios.get(`${API_URL}/${ticketId}`);
export const createTicket = (data) => axios.post(API_URL, data);
export const updateTicket = (ticketId, data) =>
  axios.put(`${API_URL}/${ticketId}`, data);
export const deleteTicket = (ticketId) =>
  axios.delete(`${API_URL}/${ticketId}`);
