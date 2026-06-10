const validateParams = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.params, { abortEarly: false })

    if (error) {
        return res.status(400).json({
            success: false,
            error: error.details.map((el) => el.message)
        })
    }

    next()
}

export default validateParams
