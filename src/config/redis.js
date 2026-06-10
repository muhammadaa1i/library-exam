import { config } from "dotenv";
import Redis from "ioredis";
config()

const redis = new Redis({
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT || 6379
})

redis.on('connect', () => {
    console.log(`Redis connected`)
})

redis.on('error', (err) => {
    console.log(`Error is on redis ${err.message}`)
})

export { redis }