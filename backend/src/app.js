import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

import authRoutes from './routes/auth.route.js'
import applicationRoutes from './routes/application.routes.js'

import 'dotenv/config';


const app=express()

app.set("trust proxy", 1);
app.use(express.json())
app.use(cors(
    {origin:process.env.CLIENT_URL || "http://localhost:5173",
    credentials:true
}
))
app.use(cookieParser())


app.get('/getHealth',(req,res)=>{
    
    res.status(200).send({
        msg:"all ok "
    })
})

app.use('/api/auth',authRoutes.router)
app.use('/api/',applicationRoutes)

export default app