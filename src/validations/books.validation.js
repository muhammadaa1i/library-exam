import Joi from 'joi'

const bookCreate = Joi.object({
    title: Joi.string().trim().min(1).max(120).required().messages({
        'string.empty': 'Title is required',
        'string.min': 'Title must be at least 1 character',
        'string.max': 'Title must be 120 characters maximum',
        'any.required': 'Title is required'
    }),

    author: Joi.string().trim().min(1).max(80).required().messages({
        'string.empty': 'Author is required',
        'string.min': 'Author must be at least 1 character',
        'string.max': 'Author must be 80 characters maximum',
        'any.required': 'Author is required'
    }),

    price: Joi.number().positive().precision(2).required().messages({
        'number.base': 'Price must be a number',
        'number.positive': 'Price must be positive',
        'any.required': 'Price is required'
    }),

    category_id: Joi.number().integer().positive().optional().messages({
        'number.base': 'Category id must be a number',
        'number.integer': 'Category id must be an integer',
        'number.positive': 'Category id must be positive'
    })
})

const bookUpdate = Joi.object({
    title: Joi.string().trim().min(1).max(120).messages({
        'string.empty': 'Title is required',
        'string.min': 'Title must be at least 1 character',
        'string.max': 'Title must be 120 characters maximum'
    }),

    author: Joi.string().trim().min(1).max(80).messages({
        'string.empty': 'Author is required',
        'string.min': 'Author must be at least 1 character',
        'string.max': 'Author must be 80 characters maximum'
    }),

    price: Joi.number().positive().precision(2).messages({
        'number.base': 'Price must be a number',
        'number.positive': 'Price must be positive'
    }),

    category_id: Joi.number().integer().positive().messages({
        'number.base': 'Category id must be a number',
        'number.integer': 'Category id must be an integer',
        'number.positive': 'Category id must be positive'
    })
}).min(1)

export { bookCreate, bookUpdate }
