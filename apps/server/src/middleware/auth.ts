import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt";

export interface AuthRequest extends Request {
	user?: { id: string; role: "user" | "admin" };
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
	const header = req.headers.authorization;
	if (!header?.startsWith("Bearer ")) return res.status(401).json({ message: "Unauthorized" });
	const token = header.split(" ")[1];
	try {
		const decoded = verifyAccessToken(token) as any;
		req.user = { id: decoded.id, role: decoded.role };
		next();
	} catch {
		return res.status(401).json({ message: "Unauthorized" });
	}
}

export function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
	if (!req.user) return res.status(401).json({ message: "Unauthorized" });
	if (req.user.role !== "admin") return res.status(403).json({ message: "Forbidden" });
	next();
}


