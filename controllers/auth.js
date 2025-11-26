import user from "../model.js/user.js"

const registration =async(req,res)=>{
        try{
            const{email,password}=req.body
            const userexit=await UserModel.findone({email})
         if(exitUser){
                return res.status(401).json({sucessf:false,message:"User already exist "})
            }
          const newUser= newUserModel({
            email,password
          })
          await newUser.save()
           return res.status(400).json(newUser)
        }catch(error){
       return res.status(400).json({sucess:false,message:"internal server error"})
       console.log(error)
        }
    }