import mongoose from "mongoose";

const businessSchema = new mongoose.Schema({
fullName :{
    type: String,
    required: true
},
email:{
    type: String,
    required: true,
    unique:true
},
password:{
    type: String,
    required: true
},
phoneNumber:{
    type: String,
    required: true
},
gender:{
    type:String,
    Enum:["Male","Female","Others"],
    required:true
},
place:{
    type:String,
    required:true
}
})

const Business = mongoose.model("Business", businessSchema);
export default Business;