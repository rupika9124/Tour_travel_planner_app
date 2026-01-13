import User from "../models/User.js";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

// User Registration
export const register = async (req, res) => {
  try {
    const { username, email, password, photo, role } = req.body;

    // Hash the Password
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);

    const newUser = new User({
      username,
      email,
      password: hash,
      photo,
      role: role || "user"  // Defaults to 'user' if role not provided
    });

    await newUser.save();
    res.status(200).json({ success: true, message: "Successfully Registered" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Registration Failed" });
  }
};

// User Login
export const login = async(req, res) => {

    const email = req.body.email
    
    try {

        const user = await User.findOne({email})
        // If user does not exist
        if(!user) {
            return res.status(404).json({success:false, message:'User not found'})
        }

        // If user exists then check the password
        const checkCorrectPassword = await bcrypt.compare(req.body.password, user.password)

        // If Password is incorrect
        if(!checkCorrectPassword) {
            return res.status(401).json({success:false, message:'Incorrect email or Password'})
        }

        const {password, role, ...rest} = user._doc

        // Create JWT
        const token = jwt.sign({id: user._id, role: user.role}, process.env.JWT_SECRET_KEY,
            {expiresIn: "15d"})

        // Set token in the browser cookies and send the response to the client
        res.cookie('accessToken', token, {
            httpOnly: true,
            expires: token.expiresIn
        }).status(200).json({token, data:{...rest}, role})

    } catch(err) {
        res.status(500).json({success:false, message:'Failed to Login'})
    }
};
