import mongoose from "mongoose";

//1 step:you need to create a schema
//2 step:you would create a model based off of that schema
const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const Note = mongoose.model("Note", noteSchema);
export default Note;
