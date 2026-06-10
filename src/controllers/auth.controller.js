import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { pool } from '../config/db.js'
import { redis } from '../config/redis.js'
import { sendOtpEmail } from '../config/mailer.js'

const generateOtp = () => String(Math.floor(100000 + Math.random() * 900000))

const OTP_TTL = 5 * 60

class AuthController {
    async register(req, res) {
        try {
            const { username, email, password } = req.body

            const existing = await pool.query('SELECT * FROM users WHERE email = $1', [email])

            if (existing.rows.length > 0) {
                return res.status(409).json({
                    success: false,
                    message: 'User with this email already exist'
                })
            }

            const salt = await bcrypt.genSalt(10)
            const hashedPassword = await bcrypt.hash(password, salt)

            const otp = generateOtp()
            await redis.setex(`otp:${email}`, OTP_TTL, otp)

            const newUser = await pool.query('INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email, is_verified, created_at', [username, email, hashedPassword])

            await sendOtpEmail(email, otp)

            return res.status(201).json({
                success: true,
                message: 'User created successfully',
                data: newUser.rows[0]
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }

    async verifyOtp(req, res) {
        try {
            const { email, otp } = req.body

            const result = await pool.query('SELECT * FROM users WHERE email = $1', [email])
            const cacheRedisOTP = await redis.get(`otp:${email}`)

            if (result.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                })
            }

            const user = result.rows[0]

            if (user.is_verified) {
                return res.status(400).json({
                    success: false,
                    message: 'Email already verified'
                })
            }

            if (cacheRedisOTP !== otp) {
                return res.status(400).json({
                    success: false,
                    message: 'Wrong confirmation code'
                })
            }

            await redis.del(`otp:${email}`)

            await pool.query('UPDATE users SET is_verified = TRUE WHERE id = $1', [user.id])

            return res.status(200).json({
                success: true,
                message: 'Email verified successfully'
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }

    async login(req, res) {
        try {
            const { email, password } = req.body
            const result = await pool.query('SELECT * FROM users WHERE email = $1', [email])

            if (result.rows.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: 'Email or password is incorrect'
                })
            }

            const user = result.rows[0]
            const isMatch = await bcrypt.compare(password, user.password)

            if (!isMatch) {
                return res.status(401).json({
                    success: false,
                    message: 'Email or password is incorrect'
                })
            }

            const token = jwt.sign(
                { id: user.id, email: user.email },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
            )

            return res.status(200).json({
                success: true,
                message: 'Successful login',
                token,
                data: {
                    id: user.id,
                    username: user.username,
                    email: user.email
                }
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }

    async resendOtp(req, res) {
        try {
            const { email } = req.body

            const result = await pool.query('SELECT * FROM users WHERE email = $1', [email])

            if (result.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Email not found'
                })
            }

            const user = result.rows[0]

            if (user.is_verified) {
                return res.status(400).json({
                    success: false,
                    message: 'Email already verified'
                })
            }

            const otp = generateOtp()
            await redis.setex(`otp:${email}`, OTP_TTL, otp)

            await sendOtpEmail(email, otp)

            return res.status(200).json({
                success: true,
                message: 'Otp resent successfully'
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }
}

export default new AuthController()