const express = require("express")
const authMiddleware = require("../middleware/auth.middleware")
const accountController = require("../controllers/account.controller")


const router = express.Router()




/**
 * -post /api/account/create
 * -create a new account for the authenticated user
 * -requires authentication
 * -request
 */

router.post("/",authMiddleware.authMiddleware,accountController.createAccountController)




module.exports = app