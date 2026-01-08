const express = require("express")
const router= express.Router()
const {createUser,readUser,updateUser,deleteUser}= require("./userController")


router.get("/readuser", readUser) // read data
router.post("/createuser", createUser) // create data
router.put("/updateuser/:id", updateUser)// update data
router.delete("/deleteuser/:id", deleteUser)// delete data 

module.exports= router 