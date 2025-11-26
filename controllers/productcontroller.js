import Product from "../modles/product.js"



export const createProduct = async(req,res)=>{
    try{
const{brand,name,price,description}=req.body

const data =await Product.create({brand,name,price,description})
return res.status(200).json({message:"product create sucessfully",data})
    }
    catch(error){
        return res.status(200).json({message:"product failled to create",error:error.message})
    }
}
