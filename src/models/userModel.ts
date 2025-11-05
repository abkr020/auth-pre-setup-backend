import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  googleId?: string;
  email: string;
  name: string;
  picture?: string;
  provider: "google" | "email";
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    googleId: { type: String, unique: true, sparse: true },
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    picture: { type: String },
    provider: { type: String, enum: ["google", "email"], required: true },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>("User", userSchema);
