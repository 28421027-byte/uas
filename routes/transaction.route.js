import express from "express"
import { create,getALL,update,deleteTransaction } from "../controllers/transaction.controller.js"

const router = express.Router()
router.post('/create', create)
router.get('/getALL',getALL)
router.put("/update",update)
router.delete("/delete",deleteTransaction)


export default router