import Joi from 'joi'

const register = Joi.object({
    username: Joi.string().trim().min(3).max(30).required().messages({
        'string.min': 'Username must be 3 letters at least',
        'string.max': 'Username must be 30 letters maximum',
        'any.required': 'Username is required'
    }),

    email: Joi.string().trim().email().max(30).required().messages({
        'string.email': 'Email must be a valid email',
        'string.max': 'Email must be 30 letters maximum',
        'any.required': 'Email is required'
    }),

    password: Joi.string().trim().max(255).required().messages({
        'string.max': 'Password must be 255 letters maximum',
        'any.required': 'Password is required'
    })
})

const login = Joi.object({
    email: Joi.string().trim().email().max(30).required().messages({
        'string.email': 'Email must be a valid email',
        'string.max': 'Email must be 30 letters maximum',
        'any.required': 'Email is required'
    }),

    password: Joi.string().trim().max(255).required().messages({
        'string.max': 'Password must be 255 letters maximum',
        'any.required': 'Password is required'
    })
})

const verifyOtp = Joi.object({
    email: Joi.string().trim().email().max(30).required().messages({
        'string.email': 'Email must be a valid email',
        'string.max': 'Email must be 30 letters maximum',
        'any.required': 'Email is required'
    }),

    otp: Joi.string().trim().length(6).pattern(/^[0-9]{6}$/).required().messages({
        'string.length': 'OTP must be 6 digits',
        'string.pattern.base': 'OTP must be numeric',
        'any.required': 'OTP is required'
    })
})

const resendOtp = Joi.object({
    email: Joi.string().trim().email().max(30).required().messages({
        'string.email': 'Email must be a valid email',
        'string.max': 'Email must be 30 letters maximum',
        'any.required': 'Email is required'
    })
})

export { register, login, verifyOtp, resendOtp }