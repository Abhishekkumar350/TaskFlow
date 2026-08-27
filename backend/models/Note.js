import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: "",
    },

    content: {
      type: String,
      default: "",
    },

    color: {
      type: String,
      enum: ["yellow", "green", "blue", "pink", "purple"],
      default: "yellow",
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Note", noteSchema);
