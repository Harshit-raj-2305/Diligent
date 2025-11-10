import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IProduct extends Document {
	title: string;
	description: string;
	price: number;
	images: string[];
	category: Types.ObjectId;
	stock: number;
	rating: number;
	createdAt: Date;
}

const ProductSchema = new Schema<IProduct>(
	{
		title: { type: String, required: true, trim: true, minlength: 2, maxlength: 200 },
		description: { type: String, required: true, trim: true, minlength: 10, maxlength: 5000 },
		price: { type: Number, required: true, min: 0 },
		images: {
			type: [String],
			validate: {
				validator: (arr: string[]) => arr.every((s) => /^https?:\/\/|^\/\w+/i.test(s)),
				message: "Each image must be a URL or local path"
			},
			default: []
		},
		category: { type: Schema.Types.ObjectId, ref: "Category", required: true, index: true },
		stock: { type: Number, required: true, min: 0, index: true },
		rating: { type: Number, default: 0, min: 0, max: 5 },
		createdAt: { type: Date, default: Date.now }
	},
	{
		versionKey: false
	}
);

// For text search on title/description
ProductSchema.index({ title: "text", description: "text" });
// Common filters
ProductSchema.index({ category: 1, price: 1 });
ProductSchema.index({ createdAt: -1 });

export const Product: Model<IProduct> =
	mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);


