import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICategory extends Document {
	name: string;
	slug: string;
}

const CategorySchema = new Schema<ICategory>(
	{
		name: {
			type: String,
			required: true,
			trim: true,
			minlength: 2,
			maxlength: 100
		},
		slug: {
			type: String,
			required: true,
			lowercase: true,
			trim: true,
			unique: true,
			match: [/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid slug"]
		}
	},
	{ versionKey: false }
);

CategorySchema.index({ slug: 1 }, { unique: true });
CategorySchema.index({ name: 1 });

export const Category: Model<ICategory> =
	mongoose.models.Category || mongoose.model<ICategory>("Category", CategorySchema);


