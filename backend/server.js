import express from "express"
import pool from "./dbconnection/db.js"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config();

const app = express()

const port = process.env.port||5000

app.use(cors());
app.use(express.json());

//====================================================================POSTS==========================================================

//===================================================================GETS==========================================================
app.get("/", (req,res)=>{
    res.send("Online")
})

app.get("/menu", async (req,res)=>{
    try
    {
        const [rows] = await pool.execute("SELECT * FROM menu")
        res.json(rows)
    }
    catch(error)
    {
        console.log(error)
        res.status(500).json({ message: "Unable to get menu", error: error.message })
    }
})

app.listen(port , ()=>{
    console.log(`${port}`)
})