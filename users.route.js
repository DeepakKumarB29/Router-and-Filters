import express from "express";

const userRoutes = express.Router();

userRoutes
  .get("/", (req, res) => {
    res.send("Here is the list of all users.");
  })
  .post("/", (req, res) => {
    res.send("A new user has been added.");
  });

export { userRoutes };
