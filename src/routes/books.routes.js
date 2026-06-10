import { Router } from "express";
import booksController from "../controllers/books.controller.js";
import validate from '../middlewares/validate.middleware.js'
import { bookCreate, bookUpdate } from '../validations/books.validation.js'

const router = new Router()

router
    .get('/', booksController.get)
    .post('/', validate(bookCreate), booksController.post)
    .put('/:id', validate(bookUpdate), booksController.put)
    .delete('/:id', booksController.delete)
    .get('/:id', booksController.getByID)
    
export { router }