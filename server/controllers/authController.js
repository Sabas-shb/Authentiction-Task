const User=require ("../models/User");
const bcrypt=require("bcryptjs");
const jwt= require ('jsonwebtoken');


//singup
const signup = async (req,res) =>{
    try{
        const { name,email,password } = req.body;

        if(!password){
            return res.status(400).json({message:"Password missing"});
        }
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"Email already exists"});
        }

        //hashpasword
        const salt = await bcrypt.genSalt(10);
        const hashed = await bcrypt.hash(password,salt);

        //create user
        await User.create({name,email,password:hashed});

        res.status(200).json({message:"Signup successful"});
    }catch(err){
        res.status(500).json({message:"Server error",error:err.message});
    }

};

//login

const login = async (req,res) => {
    try{
        const{email,password}=req.body

        //find user by email
        const user = await User.findOne({email})
        if(!user) return res.status(401).json({message:"User not found"})

        //compare password     
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch) return res.status(400).json({message:"Invalid password"}) 
        
            
        // if token already exists (do not create new)
        if (user.token) {
        try {
        // verify token is still valid
        jwt.verify(user.token, process.env.JWT_SECRET);

        return res.status(200).json({
          message: "Already logged in",
          token: user.token
        });

        } catch (err) {
        // token expired → clear it
        user.token = null;
        }
        }
        

        //create token only first time
        const token = jwt.sign({id:user._id,email:user.email,name:user.name},process.env.JWT_SECRET,{expiresIn:'1hr'});

         //  Save token in DB
        user.token = token;
        await user.save();


        res.json({message:"Login successful",token })

    }catch(err){
        res.status(500).json({message:"Server error", error:err.message});
    }
};


//profile

const profile = async (req,res) => {
    try{
        const user = await User.findById(req.user.id).select(" -password -token -__v");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: `Welcome ${user.name}`,
      data: {
        name: user.name,
        email: user.email
      }
    });
        //res.json(user);
    }catch(err){
        res.status(500).json({message:"Server error"});
    }
};


module.exports= {
    signup,login,profile
}