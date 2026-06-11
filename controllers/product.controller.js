import { title } from "process";
import {prisma} from "../lib/prisma.js"
import { existsSync, unlinkSync } from "fs"



const removeFileFromStatic = async (filename) =>{
    existsSync(`.uploads/${filename}`) && unlinkSync(`./uploads/${filename}`);

}

export const createProduct = async (req,res) => {
    console.log(req.file)
    const filename = req.file.filename
    const body = req.body

    await prisma.product.create({
        data : {
            name : body.name,
            category : body.category,
            price : body.price,
            image : filename

        }
    })


    return res.json ({
        message : "product berhasil dimasukan"
    })

}



export const getALL =  async (req,res) => {
    const data = await prisma.product.findMany()

     return res.json(data)
        
}

export const updateProduct = async (req,res) => {
    
    const body = req.body

    const oldImage = await prisma.product.findUnique({
        where: {
            id: Number(req.params.id)
        },
        select:{
            image: true
        }
    })

    let data = {
        name : body.name,
        category : body.category,
        price : body.price

    }
    if (req.file) {
        data = {
            ... data,
            image : req.file.filename
        }
    }

    const updateData = await prisma.product.update({
        where: {
            id: Number(req.params.id)
        },
        data
    })

    

    if(req.file && updateData) {
        await removeFileFromStatic(oldImage.image)
    }
    res.json({
        message: 'update berhasil diupdate'
    })

}
    

