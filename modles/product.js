import mongoose from "mongoose";

const Product =mongoose.model('product',new mongoose.Schema
    (
        {
            brand :{type:String,required:true},
            name :{type:String,required:true},
            price :{type:Number,required:true},
            description:{type:String,required:true},
        },{
            timestamps : true
        }
    )
)
export default Product;