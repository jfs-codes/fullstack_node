import db from "../database/connection.js";
import { Router } from "express";

const router = Router();

router.get("/players", async (req, res) => {
  const result = await db.prepare("SELECT * FROM players;").all();

  res.send({ data: result });
});

router.post("/players", async (req, res) => {
    const { name, role } = req.body || {};

    if (!name) {
        return res.status(400).send({ errorMessage: "The key `name` must be defined in the body" });
    }

    try {
        const result = await db.prepare(`INSERT INTO players (name, role) VALUES (?, ?);`).get(name, role || 'player');

        res.send({ data: result });
    } catch (error) {
        console.log(error);

        res.status(500).send({ errorMessage: "Error in creating a new player" });
    }
});

export default router;
