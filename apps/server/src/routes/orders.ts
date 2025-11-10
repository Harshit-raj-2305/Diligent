import { Router } from "express";
import { body, validationResult } from "express-validator";
import { requireAuth, AuthRequest, requireAdmin } from "../middleware/auth";
import { Order, Product } from "../models";

export const router = Router();

router.post(
	"/",
	requireAuth,
	[
		body("items").isArray({ min: 1 }),
		body("items.*.productId").isMongoId(),
		body("items.*.qty").isInt({ min: 1 }),
		body("items.*.price").isFloat({ min: 0 }),
		body("shippingAddress").isString().isLength({ min: 5, max: 500 })
	],
	async (req: AuthRequest, res) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
		const { items, shippingAddress } = req.body as {
			items: { productId: string; qty: number; price: number }[];
			shippingAddress: string;
		};
		// Validate products and stock
		const productIds = items.map(i => i.productId);
		const products = await Product.find({ _id: { $in: productIds } }).select("price stock").lean();
		if (products.length !== items.length) return res.status(400).json({ message: "Invalid products" });
		// Calculate total and reduce stock
		let total = 0;
		for (const it of items) {
			const prod = products.find(p => p._id.toString() === it.productId)!;
			if (prod.stock < it.qty) return res.status(400).json({ message: "Insufficient stock" });
			total += it.price * it.qty;
		}
		// Simulate payment success
		const order = await Order.create({
			user: req.user!.id,
			items: items.map(i => ({ product: i.productId, qty: i.qty, price: i.price })),
			total,
			shippingAddress,
			status: "paid"
		});
		// Decrement stock
		await Promise.all(
			items.map(it =>
				Product.updateOne({ _id: it.productId }, { $inc: { stock: -it.qty } })
			)
		);
		return res.status(201).json(order);
	}
);

router.get("/", requireAuth, async (req: AuthRequest, res) => {
	const isAdmin = req.user!.role === "admin";
	const filter = isAdmin ? {} : { user: req.user!.id };
	const orders = await Order.find(filter).sort("-createdAt").lean();
	return res.json(orders);
});


