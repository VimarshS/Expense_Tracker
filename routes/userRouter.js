import express from 'express'
import { login, register } from '../controllers/userController.js'
import authMiddleware from '../middlewares/authMiddleware.js'
import { addIncome, deleteIncome, getIncome, updateIncome } from '../controllers/incomeController.js'
const userRouter =express.Router()

userRouter.post('/register',register)
userRouter.post("/login",login)

userRouter.post('/add-income',authMiddleware,addIncome )
userRouter.put('/update-income/:id',authMiddleware,updateIncome)
userRouter.delete('/delete-income/:id',deleteIncome)
userRouter.get('/get-income',authMiddleware,getIncome)

export default userRouter