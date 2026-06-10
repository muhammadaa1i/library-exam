import { config } from "dotenv";
import { Pool } from "pg";
config()

const required = ['DB_USER', 'DB_PASSWORD', 'DB_HOST', 'DB_NAME']
for (const key of required) {
    if (!process.env[key]) throw new Error(`Missing env var: ${key}`)
}

const pool = new Pool({
    user: process.env.DB_USER,
    password: String(process.env.DB_PASSWORD),
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME
})

export { pool }