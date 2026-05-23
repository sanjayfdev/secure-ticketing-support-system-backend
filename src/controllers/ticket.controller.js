import { Ticket } from "../models/ticket.model.js";
import {
  createTicketService,
  getAllTicketsService,
  getTicketService,
} from "../services/ticket.service.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js"; // 1. Import your custom ApiError class
import asyncHandler from "../utils/asyncHandler.js";

// CREATE TICKET
export const createTicket = asyncHandler(async (req, res) => {
  const newTicket = await createTicketService(req);
  if (!newTicket) {
    throw new ApiError(
      400,
      "Failed to create the ticket. Please check your inputs.",
    );
  }
  return res
    .status(201)
    .json(new ApiResponse(201, "Ticket Created Successfully", newTicket));
});

// GET USER TICKETS
export const getUserTickets = asyncHandler(async (req, res) => {
  const tickets = await getTicketService(req);

  return res
    .status(200)
    .json(new ApiResponse(200, "User tickets retrieved successfully", tickets));
});

// GET ALL TICKETS (ADMIN)
export const getAllTickets = asyncHandler(async (req, res) => {
  const tickets = await getAllTicketsService();

  return res
    .status(200)
    .json(new ApiResponse(200, "All tickets retrieved successfully", tickets));
});

// UPDATE TICKET STATUS (ADMIN)
export const updateTicketStatus = asyncHandler(async (req, res) => {
  const { status, adminNote } = req.body;

  if (!status && !adminNote) {
    throw new ApiError(400, "Please provide a status or admin note to update.");
  }

  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) {
    throw new ApiError(404, "Ticket not found");
  }

  ticket.status = status || ticket.status;
  ticket.adminNote = adminNote || ticket.adminNote;
  await ticket.save();
  return res
    .status(200)
    .json(new ApiResponse(200, "Ticket status updated successfully", ticket));
});
