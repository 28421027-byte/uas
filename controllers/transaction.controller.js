import { prisma } from "../lib/prisma.js";

export const create =async (req, res) => {
    const body = req.body
    await prisma.transaction.create({
        data : {
            jumlah : body.jumlah,
            metode_pembayaran : body.metode_pembayaran,
            customerID : Number(body.customerID)


        }
    })
    return res.json({
        message : "transaksi berhasil dimasukan"
    })
}

export const getById = async (req,res) => {
    const body = req.body
    const transaction = await prisma.transaction.findUnique({
        where : {
            id : Number(id)
        },
        include :{
            customer: true
        }
    })
    if(!transaction){
        return res.status(400).json({
            message :"data tidak ditemukan"
        }) 
    }
    return res.json({
        message : "data berhasil ditemukan",
        data:transaction
    })
}

export const getALL = async (req , res) =>{
    const transaction = await prisma.transaction.findMany({
        include : {
            customer : true
        
        }
    })
    return res.json({
        message : "berhasil mengambil semua data transaksi",
        data : transaction
        
    })
}



export const update = async (req,res) => {
    try {
        
        const { id, jumlah, metode_pembayaran } = req.body

        const updateTransaction = await prisma.transaction.update({
            where: {
                id: Number(id)
            },
            data: {
                jumlah: jumlah,
                metode_pembayaran: metode_pembayaran
            }
        })

        return res.json({
            message: "data berhasil diperbarui",
            data: updateTransaction
        })

    } catch (error) {
        return res.status(400).json({
            message: "data gagal diperbarui, id tidak ditemukan"
        })
    }
}

export const destroy = async (req ,res) => {
    try {
        const {id} =req.body
        await prisma.transaction.delete({
            where : {
                id : Number (id)
            }
        })
        return res.json({
            message : "data berhasil dihapus"
        })
    } catch (error){
        return res.status(400).json({
            message : "data gagal dihapus, id tidak ditemukan"
        })
    }

}