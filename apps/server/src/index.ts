import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import mongoose from "mongoose";

import { router as healthRouter } from "./routes/health";
import { router as authRouter } from "./routes/auth";
import { router as productsRouter } from "./routes/products";
import { router as ordersRouter } from "./routes/orders";

const app = express();

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.set("trust proxy", 1);

const allowedOrigin = process.env.CLIENT_ORIGIN || "http://localhost:3000";
app.use(
	cors({
		origin: allowedOrigin,
		credentials: true
	})
);

const limiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	limit: 100
});
app.use(limiter);

app.use("/api/health", healthRouter);
app.use("/api/auth", authRouter);
app.use("/api/products", productsRouter);
app.use("/api/orders", ordersRouter);

app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
	console.error(err);
	res.status(err.status || 500).json({ message: err.message || "Internal Server Error" });
});

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/diligent";

async function start() {
	try {
		await mongoose.connect(MONGO_URI);
		console.log("Connected to MongoDB");
		app.listen(PORT, () => {
			console.log(`API server running on http://localhost:${PORT}`);
		});
	} catch (e) {
		console.error("Failed to start server", e);
		process.exit(1);
	}
}

if (process.env.NODE_ENV !== "test") {
	start();
}

export default app;


