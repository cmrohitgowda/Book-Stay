import express from "express";
import cors from "cors";

import Listing from "./models/listing.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// allow requests from frontend hosted on different server or allow only your Vite dev origin
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true, // only if you need cookies/auth
  })
);

app.get("/listings", async (req, res) => {
  try {
    const allListing = await Listing.find({});
    return res.status(200).json({ sucess: true, data: allListing });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      sucess: false,
      error: "Server couldn't fetch listings from Database",
    });
  }
});

export default app;
