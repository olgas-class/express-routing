import express from "express";
import pizzasRouter from "./routers/pizzas.js";
import ordersRouter from "./routers/orders.js";

const app = express();
const port = 3000;

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.type("html").send("<h1>Ciao sono api delle pizze</h1>");
});

app.use("/pizzas", pizzasRouter);
app.use("/orders", ordersRouter);

app.listen(port, () => {
  console.log("App is listening on port " + port);
});
