import { Router } from "express";
import { body, param, query, validationResult } from "express-validator";
import { Product } from "../models";
import { requireAdmin, requireAuth } from "../middleware/auth";

export const router = Router();

router.get(
	"/",
	[
		query("q").optional().isString(),
		query("category").optional().isString(),
		query("minPrice").optional().isFloat({ min: 0 }),
		query("maxPrice").optional().isFloat({ min: 0 }),
		query("page").optional().isInt({ min: 1 }).toInt(),
		query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
		query("sort").optional().isString()
	],
	async (req, res) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
		const {
			q,
			category,
			minPrice,
			maxPrice,
			page = 1,
			limit = 12,
			sort = "-createdAt"
		} = req.query as any;
		const filter: any = {};
		if (q) filter.$text = { $search: q };
		if (category) filter.category = category;
		if (minPrice || maxPrice) filter.price = { ...(minPrice ? { $gte: Number(minPrice) } : {}), ...(maxPrice ? { $lte: Number(maxPrice) } : {}) };
		const [items, total] = await Promise.all([
			Product.find(filter)
				.sort(sort as string)
				.skip((Number(page) - 1) * Number(limit))
				.limit(Number(limit))
				.select("title price images rating category createdAt")
				.lean(),
			Product.countDocuments(filter)
		]);
		return res.json({ items, page: Number(page), total });
	}
);

router.get("/:id", [param("id").isMongoId()], async (req, res) => {
	const errors = validationResult(req);
	if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
	const prod = await Product.findById(req.params.id).lean();
	if (!prod) return res.status(404).json({ message: "Product not found" });
	return res.json(prod);
});

router.post(
	"/",
	requireAuth,
	requireAdmin,
	[
		body("title").isString().isLength({ min: 2 }),
		body("description").isString().isLength({ min: 10 }),
		body("price").isFloat({ min: 0 }),
		body("images").optional().isArray(),
		body("category").isMongoId(),
		body("stock").isInt({ min: 0 }),
		body("rating").optional().isFloat({ min: 0, max: 5 })
	],
	async (req, res) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
		const created = await Product.create(req.body);
		return res.status(201).json(created);
	}
);

router.put(
	"/:id",
	requireAuth,
	requireAdmin,
	[
		param("id").isMongoId(),
		body("title").optional().isString().isLength({ min: 2 }),
		body("description").optional().isString().isLength({ min: 10 }),
		body("price").optional().isFloat({ min: 0 }),
		body("images").optional().isArray(),
		body("category").optional().isMongoId(),
		body("stock").optional().isInt({ min: 0 }),
		body("rating").optional().isFloat({ min: 0, max: 5 })
	],
	async (req, res) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
		const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
		if (!updated) return res.status(404).json({ message: "Product not found" });
		return res.json(updated);
	}
);

router.delete("/:id", requireAuth, requireAdmin, [param("id").isMongoId()], async (req, res) => {
	const errors = validationResult(req);
	if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
	const deleted = await Product.findByIdAndDelete(req.params.id);
	if (!deleted) return res.status(404).json({ message: "Product not found" });
	return res.status(204).send();
});


