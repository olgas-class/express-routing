import express from "express";

const router = express.Router();

// INDEX
router.get("/", () => {});

// SHOW
router.get("/:id", () => {});

// STORE
router.post("/", () => {});

// UPDATE
router.put("/:id", () => {});

// MODIFY
router.patch("/:id", () => {});

// DESTROY
router.delete("/:id", () => {});

export default router;
