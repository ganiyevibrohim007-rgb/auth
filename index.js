import express from "express"
import mongoose from "mongoose";
import { config } from "dotenv";
import cors from "cors"
import productRouter from "./routers/products.js"
import usersRouter from "./routers/users.js"
import cotegoryRouter from "./routers/cotegary.js"

config();
let app = express();

app.use(express.json())
app.use(cors())


mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => {
        console.log("Mongodb connected");
    })
    .catch((err) => {
        console.log((err.message));

    })

app.use("/products", productRouter)
app.use("/users", usersRouter)
app.use("/cotegory", cotegoryRouter)

app.listen(process.env.PORT, () => {
    console.log("Start");

})