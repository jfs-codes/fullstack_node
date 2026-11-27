import express from "express";
import playersRouter from './routers/playersRouter.js';

const app = express();

app.use(express.json());

app.use(playersRouter);



const PORT = process.env.PORT || 8080;

app.listen(8080, () => {
  console.log("Server is running on the port", PORT);
});
