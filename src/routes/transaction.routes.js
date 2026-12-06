const {Router} = require('express');
const {authMiddleware} = require("../middleware/auth.middleware")
const transactionController = require("../controllers/transaction.controller")
const transactionRoutes = Router();



const transactionRouter = Router();

transactionRouter.post("/",authMiddleware,transactionController.createTransaction)
transactionRouter.get("/",authMiddleware,transactionController.getAllTransactions)
transactionRouter.get("/:id",authMiddleware,transactionController.getTransactionById)
transactionRouter.post("/reverse/:id",authMiddleware,transactionController.reverseTransaction)




module.exports = transactionRouter;