import express from "express";
import orderRoutes from "./routes/orders.route.js";
import { userRoutes } from "./routes/users.route.js";

const app = express();
const PORT = 4000;

app.use("/orders", orderRoutes);

app.use("/users", userRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
