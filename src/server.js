import { config } from 'dotenv'
import cors from 'cors'
import { router } from './routes/index.routes.js'
import express from 'express'
config()

const port = process.env.PORT || 3001
const app = express()

app.use(cors())
app.use(express.json())
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next()
})

app.use(router)

app.listen(port, () => {
    console.log(`Server is running on port: ${port}`)
})