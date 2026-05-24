import express, { urlencoded } from "express";
import cors from 'cors';
import helmet from 'helmet';
import ticketRouter from "./routes/ticket.routes.js";
import authRouter from "./routes/auth.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

// middlewares
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(helmet());
app.use(cors({
    origin : ["https://secure-ticketing-support-system-fro.vercel.app",
    "http://localhost:5173"]
})) 

app.get("/", (req, res) => {
  res.json({
    message: "Support Ticket System API Running",
  });
});

// Routes
app.use("/api/tickets", ticketRouter);
app.use("/api/auth", authRouter);

// Global Error Middleware
app.use(errorMiddleware);

export default app;