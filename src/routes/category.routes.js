import { Router } from "express";
import categoriesController from "../controllers/categories.controller.js";
import validate from '../middlewares/validate.middleware.js'
import { categoryCreate, categoryUpdate } from '../validations/category.validation.js'

const router = new Router()

router
    .get('/', categoriesController.get)
    .post('/', validate(categoryCreate), categoriesController.post)
    .put('/:id', validate(categoryUpdate), categoriesController.put)
    .delete('/:id', categoriesController.delete)
    .get('/:id', categoriesController.getByID)

export { router }