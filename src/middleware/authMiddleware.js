import jwt from 'jsonwebtoken';
import User from '../models/user.js';

const authMiddleware=async(req,res,next)=>{
    try {
        const authHeader=req.headers.authorization;
        if(!authHeader){
            return res.status(401).json({ message: "Authorization is missing" });
        }
        const token=authHeader.split(" ")[1];
        if(!token){
            return res.status(401).json({ message: "Token is missing" });
        }
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        const user=await User.findById(decoded.id).select("-password");
        if(!user){
            return res.status(401).json({ message: "User not found" });
        }
        req.user=user;
        next(); 
    }
    catch(error){
        console.error("Auth Middleware Error:",error);
        res.status(401).json({ message: "Invalid token", error: error.message });
    }
}
export default authMiddleware;