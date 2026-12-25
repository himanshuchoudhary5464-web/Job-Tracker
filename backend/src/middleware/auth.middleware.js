import jwt from 'jsonwebtoken'
import "dotenv/config"

async function authUser(req,res,next) {

    
    const token=req.cookies.token
  

    if(!token)
    {
     return   res.status(401).send({
            msg:"unauthorized user"
        })
    }
    try{

        const decoded=jwt.verify(token,"cecdfa16703148ecad11e731b59fc18a933573714e5bb50e2894d283e87828f206042445")
        
        req.user={userId:decoded.id}

        next()
    }
    catch(err)
    {
        res.status(500).send({
            msg:"Not authorized, invalid token"
        })
    }
    
    
}
export default authUser