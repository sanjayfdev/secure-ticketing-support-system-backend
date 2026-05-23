import { Ticket } from "../models/ticket.model.js";

export const createTicketService = async (req) => {
  const { subject, description, category } = req.body;
  const ticket = await Ticket.create({
    subject,
    description,
    category,
    createdBy: req.user._id,
  });
  return ticket;
};

export const getTicketService = async (req) => {
  const tickets = await Ticket.find({
    createdBy: req.user._id,
  }).sort({ createdAt: -1 });
  return tickets;
};

export const getAllTicketsService = async () => {
  const tickets = await Ticket.find()
    .populate("createdBy", "name email")
    .sort({ createdAt: -1 });
  return tickets;
};
