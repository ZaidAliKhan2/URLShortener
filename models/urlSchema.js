import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
  header: String,
  query: String,
});

export const urlModel = mongoose.model("urlModel", urlSchema);
