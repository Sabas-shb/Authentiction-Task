module.exports=(req,res,next)=>{
    const{name,email,password}=req.body
    
    if(!name||!email||!password){
       return res.status(400).json({message:"All fields are required"})
    }   
    if(!/^[A-Za-z]+$/.test(name)){
        return res.status(400).json({message:"Name should contain only letters"})
        }
    if(password.length<8){
        return res.status(400).json({message:"Password must be more than 8 letters"})
    }
    
    if(!(email.includes("@gmail.com"))){
        return res.status(400).json({message:"Enter valid email"}) 
    }
    if(!/[!@$%]/.test(password)){
            return res.status(400).json({message:"must contain special characters"})
        }
   
    next()
}
