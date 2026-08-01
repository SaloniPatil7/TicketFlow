import express from "express";
import {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
   deleteTicket
} from "../controllers/ticketController.js";

const router = express.Router();

router.post("/", createTicket);
router.get("/", getTickets);
router.get("/:ticket_id", getTicketById);
router.put("/:ticket_id", updateTicket);
router.delete("/:ticket_id", deleteTicket);

export default router;
