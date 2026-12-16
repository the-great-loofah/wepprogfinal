import express from "express"
import pool from "./dbconnection/db.js"
import cors from "cors"
import dotenv from "dotenv"
import session from "express-session";
import MySQLStoreFactory from "express-mysql-session";

dotenv.config();

const app = express()

const port = process.env.port||5000

const SQLStore = MySQLStoreFactory(session)

const sessionStore = new SQLStore({
    host:"localhost",
    port: 3306,
    user: "root",
    password:"MyNewPassword@2026",
    database:"web_programming_final",
    createDatabaseTable: true
})

app.use(cors(
    {origin:"http://localhost:5173",
credentials: true}));
app.use(session({key:"user",
    secret:"finalproj",
    store:sessionStore,
    resave:false,
    saveUninitialized:false,
    cookie:{httpOnly:true, secure:false, sameSite:"lax", maxAge: 1000*60*60}
}))

app.use(express.json());

//===============================================================SESSION AND AUTH================================================

app.post("/signin", async(req,res)=>{
    try 
    {
        const {email, password} = req.body;
        const [rows] = await pool.execute("SELECT * FROM users WHERE user_email=?",[email])
        const user = rows[0]
        console.log(email, password)

        if(!user || !password)
        {
            return res.status(401).json({message:"Wrong email or password"})
        }

        req.session.user = {userId:user.user_id, email: user.user_email, isadmin: user.user_isadmin}

        req.session.save((e) =>{//USE OF AI FOR THIS Session Saving FIX. Google. (2026, 12,13). Google AI Overview[Google AI Overview, query: "Error: Session data not saving"]. www.google.com
            if(e)
            {
                console.log("session error", e)
            }
        res.json({message:"sign is was successful", user: req.session.user})
        console.log("signin success")
        })

    }
    catch(error){
        res.status(500).json({message: "sign in failure"})
    }
})

app.post("/signout",AuthCheck ,(req,res)=>{
    req.session.destroy((error)=>{
        if(error)
        {
            return res.status(500).json({message:"Failed to logout, just destroy the PC"})
        }
        res.clearCookie("user")
        res.json({message:"Youve been logged out"})
    })
})
//---------------------------------------------------------
function AuthCheck(req,res,next){
    if(!req.session.user){
        return res.status(401).json({message:"Sign in to use this feature"})
    }

    next();
}

function AdminCheck(req,res,next){ //checks is a user is an admin
    if(req.session.user.isadmin != 1){
        return res.status(401).json({message:"How did you get here?"})
    }
    next();
        
}
//----------------------------------------------------
app.get("/profile", (req,res)=>{
    res.json({user:req.session.user})
})

//====================================================================POSTS==========================================================

app.post("/signup", async (req,res)=>{
    try{
        const {fName, lName, email, password, admin} = req.body;
        const sql = "INSERT INTO users (user_fname, user_lname, user_email, user_password, user_isadmin) VALUES(?,?,?,?,?)"
        const [result] = await pool.execute(sql, [fName, lName, email, password, admin])
        // console.log(result) //DEBUG

        res.json({message:"signup was successful"})
    }
    catch(error)
    {
        res.status(500).json({message:"Something aint right in /signup", error:error.message})
    }
})

app.post("/additem", async (req,res)=>{
    try{
        const {name, price, vegan, gluten, calories, category} = req.body
        if(req.body.vegan == false){req.body.vegan = 0}else{req.body.vegan = 1} //Probably the corwning achievement of jank
        if(req.body.gluten == false){req.body.gluten = 0}else{req.body.gluten = 1}
        const sql = "INSERT INTO menu (food_name, food_price, food_vegan, food_glutenfree, food_calories, category) VALUES(?,?,?,?,?,?)"
        const [result] = await pool.execute(sql,[name, price, vegan, gluten, calories, category])
        console.log(result)
        res.json({message:"Menu item added successfully"})
    }
    catch(error){
        console.error("sign up error", error)
        res.status(500).json({message:"Something went wrong"})
    }
})

app.post("/reservations/set",async (req,res)=>{
    try{
        const {loggedUser, slotId} = req.body
        const sql = "UPDATE reservations SET reservation_user_id = ? WHERE reservation_slot_id = ?"
        const [result]=  await pool.execute(sql,[loggedUser, slotId])
        // console.log(result) //DEBUG
        res.json({message:"Reservation created"})
    }
    catch(error){
        console.error("reservations error", error)
        res.status(500).json({message:"Something went wrong"})
    }
})



//===================================================================GETS==========================================================
app.get("/", (req,res)=>{
    res.json("Online")
})

app.get("/profilecheck", AuthCheck,(req,res)=>{
    res.json({user:req.session.user})
})

//----------------------------------------------------------------------RESERVATIONS
app.get("/reservations",AuthCheck,async(req,res)=>{
    try
    {
        const [rows] = await pool.execute("SELECT * FROM reservations WHERE reservation_user_id is null")
        res.json(rows)
    }
    catch(error)
    {
        console.log(error)
        res.status(500).json({message:"unable to get reservations", error:error.message})
    }
})

app.get("/reservations/bot",async(req,res)=>{
    try
    {
        const [rows] = await pool.execute("SELECT * FROM reservations WHERE reservation_user_id is null")
        res.json(rows)
    }
    catch(error)
    {
        console.log(error)
        res.status(500).json({message:"unable to get reservations", error:error.message})
    }
})
//========================================================ADMIN
app.get("/reservations/all",AdminCheck,async(req,res)=>{
    try
    {
        const [rows] = await pool.execute("SELECT reservations.reservation_time, users.user_fname, users.user_id FROM reservations JOIN users ON users.user_id = reservations.reservation_user_id WHERE reservation_user_id IS NOT NULL")
        res.json(rows)
    }
    catch(error)
    {
        console.log(error)
        res.status(500).json({message:"unable to get reservations", error:error.message})
    }
})

app.post("/reservations/aremove", AdminCheck,async (req,res)=>{
    try{
        const{slotId} = req.body
        const sql = "UPDATE reservations SET reservation_user_id = ? WHERE reservation_slot_id = ?"
        const [result] = await pool.execute(sql,[null, slotId])
    }
    catch(error){
        console.log(error)
        res.status(500).json({message:"unable to delete your reservation, we really want you here", error:error.message})
    }
})
//===============================================================
app.post("/reservations/my",async (req,res)=>{
    try{
        const {loggedUser} = req.body
        const sql = "SELECT*FROM reservations WHERE reservation_user_id = ?"
        const [result] = await pool.execute(sql,[loggedUser])
        res.json(result)
    }
    catch(error)
    {
        console.log(error)
        res.status(500).json({message:"unable to get your reservations", error:error.message})
    }
})

app.post("/reservations/remove", async (req,res)=>{
    try{
        const{loggedUser, slotId} = req.body
            if (!loggedUser || !slotId) {
      return res.status(400).json({ 
        message: "Missing loggedUser or slotId", 
        received: req.body 
      });
    }
        const sql = "UPDATE reservations SET reservation_user_id = ? WHERE reservation_slot_id = ? AND reservation_user_id = ?"
        const [result] = await pool.execute(sql,[null, slotId, loggedUser])
    }
    catch(error){
        console.log(error)
        res.status(500).json({message:"unable to delete your reservation, we really want you here", error:error.message})
    }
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
app.listen(port , ()=>{ //this must be here or nothing works
    console.log(`${port}`)
})