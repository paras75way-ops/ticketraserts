import mongoose from "mongoose";
interface ITicket extends mongoose.Document {
  title: string;
  description: string;
  status: "open" | "in_progress" | "closed";
   
  CreatedBy?: mongoose.Types.ObjectId; // Optional reference to User
  AssignedTo?: mongoose.Types.ObjectId; // Optional reference to User
  createdAt: Date;
  updatedAt: Date;
}

const ticketSchema = new mongoose.Schema<ITicket>(
  {
    title: { type: String, required: true },            
    description: { type: String, required: true },
    status: {
      type: String,
      enum: ["open", "in_progress", "closed"],
      default: "open",
    },
    AssignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    CreatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    
    // Reference to User
  },
  { timestamps: true }
);

const Ticket = mongoose.model<ITicket>("Ticket", ticketSchema);
export default Ticket;