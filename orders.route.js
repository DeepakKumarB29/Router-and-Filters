import express from "express";

const orderRoutes = express.Router();

orderRoutes
  .get("/", (req, res) => {
    res.send("Here is the list of all orders.");
  })
  .post("/", (req, res) => {
    res.send("A new order has been added.");
  });

export default orderRoutes;
