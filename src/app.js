import express from "express";
import morgan from "morgan";
import lenguajeRoutes from "./routes/lenguaje.routes.js";
const app = express();

app.set("port", 4000);
app.use(morgan("dev"));
app.use(express.json());
app.use('/api/languages', lenguajeRoutes);


export default app;
