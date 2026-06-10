import jwt from 'jsonwebtoken'

const authMiddleware = (req, res, next) => {
    if (!req || !req.headers) {
        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }

    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Token doesn't exist, register first"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    } catch (err) {
        return res.status(403).json({
            success: false,
            message: "Token isn't valid"
        })
    }
}

export { authMiddleware }