import { prisma } from "../lib/prisma.js";

export const create = async (req, res) => {
    try {
        const body = req.body
        
        await prisma.payment.create({
            data: {
                status: body.status,
                customerID: Number(body.customerID),
                productID: Number(body.productID),
                transactionID: Number(body.transactionID)
            }
        })
        
        return res.json({
            message: "data payment berhasil dimasukan"
        })
    } catch (error) {
        return res.status(400).json({
            message: "gagal membuat payment, pastikan ID relasi valid",
            error: error.message
        })
    }
}

export const getById = async (req, res) => {
    const id = req.body.id 
    
    const payment = await prisma.payment.findUnique({
        where: {
            id: Number(id)
        },
        include: {
            customer: true,
            product: true,
            transaction: true
        }
    })
    
    if (!payment) {
        return res.status(400).json({
            message: "data tidak ditemukan"
        }) 
    }
    
    return res.json({
        message: "data berhasil ditemukan",
        data: payment
    })
}

export const getALL = async (req, res) => {
    const payments = await prisma.payment.findMany({
        include: {
            customer: true,
            product: true,
            transaction: true
        }
    })
    
    return res.json({
        message: "berhasil mengambil semua data payment",
        data: payments
    })
}

export const update = async (req, res) => {
    try {
        const { id, status } = req.body

        const updatePayment = await prisma.payment.update({
            where: {
                id: Number(id)
            },
            data: {
                status: status 
            }
        })

        return res.json({
            message: "data berhasil diperbarui",
            data: updatePayment
        })

    } catch (error) {
        return res.status(400).json({
            message: "data gagal diperbarui, id tidak ditemukan"
        })
    }
}

export const deletePayment = async (req, res) => {
    try {
        const { id } = req.body
        
        await prisma.payment.delete({
            where: {
                id: Number(id)
            }
        })
        
        return res.json({
            message: "data berhasil dihapus"
        })
    } catch (error) {
        return res.status(400).json({
            message: "data gagal dihapus, id tidak ditemukan"
        })
    }
}