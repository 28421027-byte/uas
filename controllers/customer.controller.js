import bcrypt from 'bcrypt'
import { prisma } from '../lib/prisma.js'
export const register = async(req, res) => {
    const body = req.body
    const password = body.password

    const isUsernameExist = await prisma.customer.findUnique({
        where : {
            username : body.username

        }

    })
    
    if(isUsernameExist) {
      return  res.status(400).json({
            message: 'Username already exist'
        }) 
    }

    const hashPassword = bcrypt.hashSync(password, 12)


    console.log(password,hashPassword)

    await prisma.customer.create({
        data : {
            username : body.username,
            password : hashPassword,
            no_Telp : body.no_Telp
        }
    })
    

   return res.json({
        maessage : 'pendaftaran berhasil'
    })
}



export const login = async(req, res) => {
    const body = req.body
    const username = body.username
    const password = body.password

    const isUsernameExist =await prisma.customer.findUnique({
        where:
        {
            username: username
        }
    })

    if (!isUsernameExist) {
       return res.status(401).json({
            message : 'username not found'
        })
    }

    const hashPassword = isUsernameExist.password

    if(!bcrypt.compareSync(password,hashPassword)){
       return res.status(401).json({
            message:'password salah'
        })

    }

    return res.json({
        message: 'login berhasil',
        data: {
            username: isUsernameExist.username,
            role : isUsernameExist.role,
            no_Telp:isUsernameExist.no_Telp

        }
    })
}




