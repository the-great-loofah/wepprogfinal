import mysql from "mysql2/promise"
import dotevn from "dotenv"

//Just took this straight from the sample, dont really know what to change
dotevn.config()

const pool= mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    //USE OF AI FOR THIS SSL FIX. Google. (2026, 12,06). Google AI Overview[Google AI Overview, query: "Error: ER_NOT_SUPPORTED_AUTH_MODE: Client does not support authentication protocol requested by server; consider upgrading MySQL client"]. www.google.com
    ssl:{ 
        rejectUnauthorized:false
    }
})

export default pool