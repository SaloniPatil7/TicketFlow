import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  note_text: { type: String, required: true },
  created_at: { type: Date, default: Date.now },
});

const ticketSchema = new mongoose.Schema(
  {
    ticket_id: { type: String, unique: true },
    customer_name: { type: String, required: true },
    customer_email: { type: String, required: true },
    subject: { type: String, required: true },
    description: { type: String, required: true },
    status: {
      type: String,
      enum: ["Open", "In Progress", "Closed"],
      default: "Open",
    },
    notes: [noteSchema],
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
);

// Auto-generate ticket_id like TKT-001, TKT-002 ...
ticketSchema.pre("save", async function (next) {
  if (!this.ticket_id) {
    const count = await mongoose.model("Ticket").countDocuments();
    this.ticket_id = `TKT-${String(count + 1).padStart(3, "0")}`;
  }
  next();
});

export default mongoose.model("Ticket", ticketSchema);
