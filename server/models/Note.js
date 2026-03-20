import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, default: "" },
    content: { type: String, required: true },
    color: { type: String, default: "neutral" },
    pinned: { type: Boolean, default: false },
    archived: { type: Boolean, default: false },
    label: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Note", noteSchema);
