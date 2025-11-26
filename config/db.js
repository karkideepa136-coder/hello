import mongoose from "mongoose"; 

const connectDb = async() =>{
    try{
    
await mongoose.connect('mongodb+srv://DeepaKarki:7v6iEEyyjwqKVu7x@cluster0.qdwnjeo.mongodb.net/?appName=Cluster0');
console.log("database connect sucessfuly.......");

}catch(error){
  console.log("database connect failed......",error);  
}



}
const sum=()=>{
    console.log( " hello sum");

}
export {sum}
export default connectDb