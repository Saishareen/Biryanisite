import Business from "../models/business.js";
import bcrypt from "bcrypt";

const registerBusiness = async (req, res) => {
    const{fullName,email,password,phoneNumber,gender,place}=req.body 
    try{
        const hashedPassword = await bcrypt.hash(password, 10);
        if(!fullName || !email || !password || !phoneNumber || !gender || !place){
            return res.status(400).json({message:"Please fill in all fields."})
        }
        const business = new Business({ fullName, email, password:hashedPassword, phoneNumber, gender, place });
        business.save();
        res.status(201).json({ message: "Business registered successfully" ,business});
    }catch{
        return res.status(400).json({ message: "Invalid request" });
    }
}

export default registerBusiness;