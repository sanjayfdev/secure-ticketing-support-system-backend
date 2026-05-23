import {
  createTicket,
  getAllTickets,
  getUserTickets,
  updateTicketStatus,
} from "../controllers/ticket.controller.js";
import roleMiddleware from "../middlewares/role.middleware.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import router from "express";

const ticketRouter = router();
ticketRouter.post("/create", authMiddleware, createTicket);
ticketRouter.get("/my-tickets", authMiddleware, getUserTickets);
ticketRouter.get(
  "/all",
  authMiddleware,
  roleMiddleware("admin"),
  getAllTickets,
);
ticketRouter.put(
  "/update/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateTicketStatus,
);

export default ticketRouter;