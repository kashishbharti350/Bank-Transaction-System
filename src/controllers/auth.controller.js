
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const emailService = require("../services/email.service");

/**
 * POST /api/auth/register
 * Register a new user and send a welcome email
 */
async function registerUserController(req, res) {
    try {
        const { email, name, password } = req.body;

        // Check whether user already exists
        const isExists = await userModel.findOne({ email });

        if (isExists) {
            return res.status(422).json({
                message: "User already exists",
                status: "failed"
            });
        }

        // Create new user
        const user = await userModel.create({
            email,
            name,
            password
        });

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "3d" }
        );

        // Set token in cookie
        res.cookie("token", token);

        // Send registration welcome email
        await emailService.sendRegistrationEmail(
            user.email,
            user.name
        );

        // Send successful response
        return res.status(201).json({
            message: "User registered successfully",
            status: "success",
            user: {
                _id: user._id,
                email: user.email,
                name: user.name
            },
            token
        });

    } catch (error) {
        console.error("Registration Error:", error);

        return res.status(500).json({
            message: "Internal server error",
            status: "failed"
        });
    }
}


/**
 * POST /api/auth/login
 * Login an existing user
 */
async function userLoginController(req, res) {
    try {
        const { email, password } = req.body;

        // Find user in database
        const user = await userModel.findOne({ email }).select("+password");

        if (!user) {
            return res.status(401).json({
                message: "User not found",
                status: "failed"
            });
        }

        // Verify password
        const isValidPassword = await user.comparePassword(password);

        if (!isValidPassword) {
            return res.status(401).json({
                message: "Invalid credentials",
                status: "failed"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "3d" }
        );

        // Set token in cookie
        res.cookie("token", token);

        return res.status(200).json({
            user: {
                _id: user._id,
                email: user.email,
                name: user.name
            },
            token
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            message: "Internal server error",
            status: "failed"
        });
    }
}


// Export controllers
module.exports = {
    registerUserController,
    userLoginController
};
