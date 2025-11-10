import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IOrderItem {
	product: Types.ObjectId;
	qty: number;
	price: number;
}

export interface IOrder extends Document {
	user: Types.ObjectId;
	items: IOrderItem[];
	total: number;
	shippingAddress: string;
	status: "pending" | "paid" | "shipped" | "delivered" | "cancelled";
	createdAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>(
	{
		product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
		qty: { type: Number, required: true, min: 1 },
		price: { type: Number, required: true, min: 0 }
	},
	{ _id: false }
);

const OrderSchema = new Schema<IOrder>(
	{
		user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
		items: { type: [OrderItemSchema], required: true, validate: (v: IOrderItem[]) => v.length > 0 },
		total: { type: Number, required: true, min: 0 },
		shippingAddress: { type: String, required: true, trim: true, minlength: 5, maxlength: 500 },
		status: {
			type: String,
			enum: ["pending", "paid", "shipped", "delivered", "cancelled"],
			default: "pending",
			index: true
		},
		createdAt: { type: Date, default: Date.now }
	},
	{ versionKey: false }
);

OrderSchema.index({ createdAt: -1 });

export const Order: Model<IOrder> =
	mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);


