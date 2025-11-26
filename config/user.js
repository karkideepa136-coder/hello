import mongoose from "mongoose";


 const user = mongoose.model('user',new mongoose.Schema
    (
        {
            fullname :{type:String},
            email :{type:String ,unique:true ,required:true},
            password :{type:String},
            phone :{type:String, unique:true},
            role : {type:String, emum: ['ADMIN','USER'], default:'User'}
            
        }
    )
)
export default user;