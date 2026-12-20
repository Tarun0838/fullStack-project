import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieparser from 'cookie-parser'
import connectDb from './src/config/db.js';
import authRouter from './src/routes/auth.route.js';


dotenv.config({
    path: './.env'
})

const app = express();
const port = process.env.PORT;

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use(express.json());
app.use(cookieparser());


app.get('/', (req , res) => {
    res.send("Welcome To YadavGram ");
})


// Auth routes
app.use("/api/auth/", authRouter);

app.listen(port , () => {
    connectDb();
    console.log(`server is running on localhost:${port}`);
})