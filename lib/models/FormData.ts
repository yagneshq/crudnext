import mongoose from "mongoose";

export interface IFormData extends mongoose.Document {
  name: string;
  dateOfBirth: string;
  city: string;
  state: string;
  country: string;
  hobby: {
    reading: boolean;
    singing: boolean;
  };
  gender: string;
  phone: number;
  email: string;
  address: string;
  createdBy: mongoose.Schema.Types.ObjectId;
}

const FormSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    dateOfBirth: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    country: { type: String, required: true },
    hobby: {
      reading: { type: Boolean, default: false },
      singing: { type: Boolean, default: false },
    },
    gender: { type: String, required: true },
    phone: { type: Number, required: true },
    email: { type: String, required: true },
    address: { type: String, required: true },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.FormData ||
  mongoose.model("FormData", FormSchema);
