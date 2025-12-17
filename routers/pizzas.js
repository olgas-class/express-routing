import express from "express";
import { menu } from "../data/data.js";

const router = express.Router();

// Operazioni CRUD - create, read, update, delete
// Lettura di tutte le pizze - INDEX
router.get("/", (req, res) => {
  const ingredient = req.query.ingredient;
  console.log(ingredient);

  let filteredPizzas = menu;

  if (ingredient !== undefined) {
    filteredPizzas = menu.filter((pizza) =>
      pizza.ingredients.includes(ingredient)
    );
  }
  const risposta = {
    count: filteredPizzas.length,
    results: filteredPizzas,
  };
  res.json(risposta);
});

// dettagli di una singola pizza - SHOW
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const pizza = menu.find((pizza) => pizza.id === id);
  res.json(pizza);
});

// creare una nuova pizza - STORE
router.post("/", (req, res) => {
  res.send("Creo una nuova pizza");
});

// modificare una pizza esistente - UPDATE
router.put("/:id", (req, res) => {
  res.send("Modifico una pizza");
});

// modificare solo alcuni ati di una pizza esistente - MODIFY
router.patch("/:id", (req, res) => {
  res.send("Modifico la pizza parzialmente");
});

// cancellare una pizza esistente - DESTROY
router.delete("/:id", (req, res) => {
  res.send("Cancello la pizza");
});

export default router;
