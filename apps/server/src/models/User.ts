import mongoose, { Schema, Document, Model } from "mongoose";

export type UserRole = "user" | "admin";

export interface IUser extends Document {
	name: string;
	email: string;
	passwordHash: string;
	role: UserRole;
	createdAt: Date;
}

const UserSchema = new Schema<IUser>(
	{
		name: {
			type: String,
			required: true,
			trim: true,
			minlength: 2,
			maxlength: 100
		},
		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
			match: [/^\S+@\S+\.\S+$/, "Invalid email"]
		},
		passwordHash: {
			type: String,
			required: true,
			minlength: 10
		},
		role: {
			type: String,
			enum: ["user", "admin"],
			default: "user",
			index: true
		},
		createdAt: {
			type: Date,
			default: Date.now
		}
	},
	{
		versionKey: false
	}
);

UserSchema.index({ email: 1 }, { unique: true });

export const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);


