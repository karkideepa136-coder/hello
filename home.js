import express from 'express' ; 



const app = express()


app.post('/home',(req,res)=>{

    console.log("this home is runnig...");

    res.json({
        message : "this is home page",
        people : {
            name : "ramesh",
            address : "adhikari "
        }
    })
})


app.get ('/',(req,res)=>{
    res.send("Hello I am root")
})



app.listen(3700,()=>{
    console.log("Server is runnnnning...");
})