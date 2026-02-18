const express = require ('express')
const controller = require ('../controllers/authController')
const authmiddleware = require ('../middlewares/auth')
const validate = require('../middlewares/validate')

const routes = express.Router()

routes.post('/signup',validate,controller.signup)
routes.post('/login',controller.login)
routes.get('/profile',authmiddleware,controller.profile)

module.exports = routes;