const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");


async function registerUserController(req, res) {
    const { email, name, password } = req.body

    const isExists = await userModel.findOne({ 
        email:email
     })
     

    if (isExists) {
        return res.status(422).json({ 
            message: "User already exists",
            status:"failed" });
    }

    const User = await userModel.create({ 
        email, name, password });


    const token = jwt.sign({userId: User._id}, process.env.JWT_SECRET, { expiresIn: "3d" });
    res.cookie("token", token);
    res.status(201).json({
        user:{
            _id:user._id,
            email:user.email,
            name:user.name
        },token
     })

    }
    module.exports = {
        registerUserController
    }
