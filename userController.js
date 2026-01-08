const User = require("./userSchema")

const createUser= async(req,res)=>{
    try{
        const newUser = await User.create(req.body)
        await newUser.save()
        res.status(200).json({msg:"user created success!!",newUser})
    }
    catch(err){
        res.status(500).json({msg:" i have err in creating user"})

    }

}


const readUser= async(req,res)=>{
    try{
        const findUser = await User.find()
        res.status(200).json({msg:"find all user",findUser})
    }
    catch(err){
        res.status(500).json({msg:" i have err in finding user"})

    }

}

const updateUser = async(req,res)=>{
  try{
        const newUser = await User.findByIdAndUpdate({_id:req.params.id},{...req.body})
        if(!newUser) res.status(404).json({msg:"user not found"})
        res.status(200).json({msg:"user updated",newUser})
    }
    catch(err){
        res.status(500).json({msg:" i have err in updating user"})

    }

}

const deleteUser = async(req,res)=>{
  try{
        const newUser = await User.findByIdAndDelete(req.params.id)
        if(!newUser) res.status(404).json({msg:"user not found"})
        res.status(200).json({msg:"user deleted",newUser})
    }
    catch(err){
        res.status(500).json({msg:" i have err in deleting user"})

    }

}

module.exports= {createUser,readUser,updateUser,deleteUser}