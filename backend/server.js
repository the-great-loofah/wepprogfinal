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
//----------------------------------------------------------------------MENU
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

app.get("/menu/vegan", async (req,res)=>{
    try
    {
        const [rows] = await pool.execute("SELECT * FROM menu WHERE food_vegan = 1")
        res.json(rows)
    }
    catch(error)
    {
        console.log(error)
        res.status(500).json({ message: "Unable to get menu", error: error.message })
    }
})

app.get("/menu/gluten", async (req,res)=>{
    try
    {
        const [rows] = await pool.execute("SELECT * FROM menu WHERE food_glutenfree = 1")
        res.json(rows)
    }
    catch(error)
    {
        console.log(error)
        res.status(500).json({ message: "Unable to get menu", error: error.message })
    }
})

app.get("/menu/dessert", async (req,res)=>{
    try
    {
        const [rows] = await pool.execute("SELECT * FROM menu WHERE category = 'dessert'")
        res.json(rows)
    }
    catch(error)
    {
        console.log(error)
        res.status(500).json({ message: "Unable to get menu", error: error.message })
    }
})
//==========================================================CONFIG
app.listen(port , ()=>{
    console.log(`${port}`)
})