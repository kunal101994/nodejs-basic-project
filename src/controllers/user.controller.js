import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const register = async(req, res)=>{
  
  try{
     const {name, email, password} = req.body;
    if (!name || !email || !password){
      return res.status(400).json({
        success:false,
        message:"please fill all the fields"
    })
  }

    const existingUser = await User.findOne({email});

    if(existingUser){
      return res.status(400).json({
        success:false,
        message:"user already exists"
      })
    }
    
    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      name,
      email,
      password:hashedPassword,
    });

    return res.status(201).json({
      success:true,
      message:"user created successfully",
      user:newUser
    })
  }catch(error){
    console.log(error);
    res.status(500).json({
      success:false,
      message:"something went wrong",
      error:error.message
    })
  }
}

export const login = async(req, res)=>{
  try{
    const {email, password} = req.body;

    if(!email || !password){
      return res.status(400).json({
        success:false,
        message:"please fill all the fields"
      })
    }
    const user = await User.findOne({email});

    if(!user){
      return res.status(400).json({
        success:false,
        message:"user not found"
      })
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);  
    if(!isPasswordMatch){
      return res.status(400).json({
        success:false,
        message:"invalid credentials"
      })
    }

    // generate token
    const token = jwt.sign({userId:user._id}, process.env.JWT_SECRET, {
      expiresIn:"1d"
    });
    user.password = undefined;
    res.status(200).json({
      success:true,
      message:"login successfully",
      user,
      token
    })

  }catch(error){
    console.log(error);
    res.status( 500).json({
      success:false,
      message:"something went wrong",
      error:error.message
    })
  }
}


export const logout = async(req, res)=>{
  try{
    res.status(200).json({
      success:true,
      message:"logout successfully"
    })

  }catch(error){
    console.log(error);
    res.status(500).json({
      success:false,
      message:"something went wrong",
      error:error.message
    })
  }
}

