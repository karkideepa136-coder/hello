import express from 'express' ; 
import connectDb, { sum } from './config/db.js';

import { productRoute } from './routes/Productroute.js';




const app = express()

app.use(express.json())

connectDb()

app.use('/proudct',productRoute)


app.post('/home',(req,res)=>{

    try {
           const email =   req.body.email
   const password =      req.body.password
    const fullname = req.body.fullname

   User.create({
        email : email ,
        phone : 987678878,
        password : password ,
        fullname :  fullname
   })

    res.json({
        message : "User Created Successfully ....",
        people : {
            name : "ramesh",
            address : "adhikari "
        }
    })
    } catch (error) {
        console.log("error occured to create",error.message);
        res.status(400).json({
            message : "Failed to create",
            error : error.message
        })
    }


})


app.post('/createUser', async(req,res)=>{

    try {
      const {email,password , fullname} =   req.body

       const result = await User.create({
            fullname : fullname,
            email :  email,
            password : password
        })

        res.status(200).json({
            message : "User created successfully",
            data : result
        })

    } catch (error) {
        console.log("error ocured",error.message);
        res.status(400).json({
            message : "error occured to create user",
            error : error.message
        })
    }
})

app.get('/getAllUser',async(req,res)=>{
    try {
      const result = await  User.findById(userId)
          res.status(200).json({
            message : "User Found successfully",
            data : result
        })

    } catch (error) {
         console.log("error ocured",error.message);
        res.status(400).json({
            message : "error occured to Get all  user",
            error : error.message
        }) 
    }
})
app.delete('/id', async(req,res)=>{

    try {
      const userId= req.params.helo
       const result = await User.FindById(id,data)
           

        res.status(200).json({
            message : "User created successfully",
            data : result
        })


    }catch (error) {
         console.log("error ocured",error.message);
        res.status(400).json({
            message : "error occured to Get all  user",
            error : error.message
        }) 
    }
}
)
app.put('/user/:id', async(req,res)=>{

    try {
      const id= req.params.id
      const {email,fullname,phone}=req.body

       const result = await User.FindByIdAndupdateId(id,{
           
    fullname:fullname,
    email:email,
    phone:phone,
       },{new:true})
       

        res.status(200).json({
            message : "User created successfully",
            data : result
        })


     }catch (error) {
         console.log("error ocured",error.message);
        res.status(400).json({
            message : "error occured to Get all  user",
            error : error.message
        }) 
    }
}
)

app.get('/user/', async(req,res)=>{

    try {
      const id= req.params.id
      const {email}=req.body

       const result = await User.FindByid(id,{
           
  
    email:email,
   
       
       })
        res.status(200).json({
            message : "User created successfully",
            data : result
        })


     }catch (error) {
         console.log("error ocured",error.message);
        res.status(400).json({
            message : "error occured to Get all  user",
            error : error.message
        }) 
    }
}
)




app.listen(3700,()=>{
    console.log("Server is runnnnning...");
})