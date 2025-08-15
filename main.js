import express from "express";
import mongoose from "mongoose";
import { nanoid } from "nanoid";
import { urlModel } from "./models/urlSchema.js";

const app = express();
const port = 3000;

mongoose.connect(
  "mongodb+srv://zaidalikhan:zaidalikhan191021@cluster0.jjjqjz3.mongodb.net/"
);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  let shortUrl = null;
  if (req.query.short) {
    shortUrl = `${req.protocol}://${req.get("host")}/${req.query.short}`;
  }
  res.render("index", { shortUrl });
});

app.post("/shorten", async (req, res) => {
  const { originalUrl } = req.body;
  const shortCode = nanoid(6);

  await urlModel.create({ header: shortCode, query: originalUrl });

  res.redirect(`/?short=${shortCode}`);
});

app.get("/:shortCode", async (req, res) => {
  const urlDoc = await urlModel.findOne({ header: req.params.shortCode });
  if (!urlDoc) return res.status(404).send("URL not found");

  res.redirect(urlDoc.query);
});

app.listen(port, () => console.log(`Server running on port ${port}`));
