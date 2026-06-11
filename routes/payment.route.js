import express from "express"
import { create,getById,getALL,update,deletePayment } from "../controllers/payment.controller.js"

const router = express.Router()
router.post('/create', create)
router.get('/getById', getById)
router.get('/getALL',getALL)
router.put("/update",update)
router.delete("/delete",deletePayment)


export default router