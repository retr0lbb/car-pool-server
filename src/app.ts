import bodyParser from "body-parser";
import express from "express"
import {router as proprietariosRouter} from "./controllers/proprietario.controller"
import cors from "cors"

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json())
app.use(cors())

app.get("/", async(_, res) => {res.status(200).send("OK")})

app.use("/proprietarios", proprietariosRouter)
app.use((err: any, req: any, res: any, next: any) => {
    console.error(err.stack)
    res.status(500).send("Algo deu errado aqui")
})


export { app };
