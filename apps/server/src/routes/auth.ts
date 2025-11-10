import { Router } from "express";
import { body, validationResult } from "express-validator";
import bcrypt from "bcryptjs";
import { User } from "../models";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/jwt";

export const router = Router();

router.post(
	"/register",
	[
		body("name").isString().isLength({ min: 2, max: 100 }),
		body("email").isEmail().normalizeEmail(),
		body("password").isStrongPassword({ minLength: 8, minSymbols: 0 })
	],
	async (req, res) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
		const { name, email, password } = req.body;
		const existing = await User.findOne({ email });
		if (existing) return res.status(400).json({ message: "Email already in use" });
		const passwordHash = await bcrypt.hash(password, 10);
		const user = await User.create({ name, email, passwordHash, role: "user" });
		return res.status(201).json({
			user: { id: user.id, name: user.name, email: user.email, role: user.role }
		});
	}
);

router.post(
	"/login",
	[body("email").isEmail(), body("password").isString().isLength({ min: 1 })],
	async (req, res) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
		const { email, password } = req.body;
		const user = await User.findOne({ email });
		if (!user) return res.status(401).json({ message: "Invalid credentials" });
		const ok = await bcrypt.compare(password, user.passwordHash);
		if (!ok) return res.status(401).json({ message: "Invalid credentials" });
		const accessToken = signAccessToken({ id: user.id, role: user.role });
		const refreshToken = signRefreshToken({ id: user.id, role: user.role });
		return res.json({
			accessToken,
			refreshToken,
			user: { id: user.id, name: user.name, email: user.email, role: user.role }
		});
	}
);

router.post("/refresh", [body("refreshToken").isString()], async (req, res) => {
	const errors = validationResult(req);
	if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
	try {
		const decoded = verifyRefreshToken(req.body.refreshToken) as any;
		const accessToken = signAccessToken({ id: decoded.id, role: decoded.role });
		return res.json({ accessToken });
	} catch {
		return res.status(401).json({ message: "Unauthorized" });
	}
});


