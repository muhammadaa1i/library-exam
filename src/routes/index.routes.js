import { Router } from "express";
import { router as authRouter } from './auth.routes.js'
import { router as categoryRouter } from './category.routes.js'
import { router as bookRouter } from './books.routes.js'

const router = new Router()

router.use('/auth', authRouter)
router.use('/categories', categoryRouter)
router.use('/books', bookRouter)

export { router }