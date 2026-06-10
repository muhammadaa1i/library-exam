import Joi from 'joi'

const categoryCreate = Joi.object({
    name: Joi.string().trim().min(2).max(60).required().messages({
        'string.empty': 'Name is required',
        'string.min': 'Name must be at least 2 characters',
        'string.max': 'Name must be 60 characters maximum',
        'any.required': 'Name is required'
    })
})

const categoryUpdate = Joi.object({
    name: Joi.string().trim().min(2).max(60).messages({
        'string.empty': 'Name is required',
        'string.min': 'Name must be at least 2 characters',
        'string.max': 'Name must be 60 characters maximum'
    })
}).min(1)



export { categoryCreate, categoryUpdate }
