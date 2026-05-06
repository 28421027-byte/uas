import {prisma} from "../lib/prisma.js"

export const create = async (req,res) => {
    const body = req.body

    await prisma.product.create({
        data : {
            name : body.name,
            category : body.category,
            price : body.price

        }
    })


    return res.json ({
        message : "product berhasil dimasukan"
    })

}

export const getById = async (req,res) => {
    const id =req.body.id
    const product = await prisma.product.findUnique({
        where : {
            id : Number(id)
        }
    })
    if (!product){
        return res.status(400).json({
            message : "data tidak ditemukan"
        })
    }
     return res.json({
        message : "berhasil mengambil data produk",
        data : product
    })
}

export const getALL =  async (req,res) => {
    const product = await prisma.product.findMany()

     return res.json({
        message : "berhasil mengambil semua data",
        data : product
    })
}

export const update = async (req,res) => {
    try {
        const { id, name, price } = req.body

        const updateProduct = await prisma.product.update({
            where: {
                id: Number(id)
            },
            data: {
                name: name,
                price: price
            }
        })

       return res.json({
            message: "data berhasil diperbarui",
            data: updateProduct
        })

    } catch (error) {
        
       return res.status(400).json({
            message: "data gagal diperbarui, id tidak ditemukan "
        })
    }
}

export const destroy = async (req, res) => {
    try {
        const { id } = req.body

        await prisma.product.delete({
            where: {
                id: Number(id)
            }
        })

        return res.json({
            message: "Data produk berhasil dihapus"
        })
    } catch (error) {
        return res.status(400).json({
            message: "Gagal menghapus, ID tidak ditemukan"
        })
    }
}
