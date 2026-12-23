const usermodel = require("../model/user.model")

const UserSignup = async (req, res)=>{
    try{
   console.log(req.body)
   const {username, email , password}=  req.body
   if(!username || !email || !password){
     return res.status(400).json({messages:"All fields are mandatory", status:false})
   }    
   const newUser = await usermodel.create(req.body)
   if(newUser){
     return res.status(200).json(({messages:"Signup successful", status:true}))
   }
} catch(error){
     console.log(error)   
    //    return res.status(500).json(({messages:"All fields are mandatory", status:false}))
       if(error.code === 11000){
        return res.status(500).json({messages:"Email already exists", status:false})
       }
    }
}

module.exports = {UserSignup}