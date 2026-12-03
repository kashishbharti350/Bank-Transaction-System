const express = require("express")
const authMiddleware = require("../middleware/auth.middleware")


const router = express.Router()




/**
 * -post /api/account/create
 * -create a new account for the authenticated user
 * -requires authentication
 * -request
 */

router.post("/",authMiddleware.authMiddleware,accountController)




module.exports = app