import { Router } from "express";
import validate from '../middlewares/validate.middleware.js'
import { login, register, resendOtp, verifyOtp } from "../validations/auth.validation.js";
import authController from './../controllers/auth.controller.js';

const router = Router()

router
    .post('/register', validate(register), authController.register)
    .post('/verify-otp', validate(verifyOtp), authController.verifyOtp)
    .post('/login', validate(login), authController.login)
    .post('/resend-otp', validate(resendOtp), authController.resendOtp)

export { router }