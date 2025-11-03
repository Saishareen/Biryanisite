import User from '../models/user.js';
import bcrypt from 'bcrypt';

const registerUser = async(req,res) => {
    const {fullName,email,password}=req.body;
    try{
        const hashedPassword= await bcrypt.hash(password,10);
      const user = await User.create({fullName,email,password:hashedPassword});
      res.status(201).json({message:"User created successfully",user});
    }catch{
        res.status(500).json({message:'Error registering user'});
    }
}

export default registerUser;

export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch){
            return res.status(400).json({ message: "Invalid password" });
        }

        res.status(200).json({ message: 'Logged in successfully' });

    } catch (error) {
        console.error("Login Error:", error);
        res.status(400).json({ message: 'Error logging in user' });
    }
};

export const updateUser = async (req, res) => {
  const { id } = req.params; // ID from URL path
  const { fullName, email, password } = req.body;

  try {
    const user = await User.findById(id); // auto-incremented _id

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update only the provided fields
    if (fullName) user.fullName = fullName;
    if (email) user.email = email;
    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      user.password = hashedPassword;
    }

    const updatedUser = await user.save();

    res.status(200).json({
      message: 'User updated successfully',
      user: {
        id: updatedUser._id,
        fullName: updatedUser.fullName,
        email: updatedUser.email,
        password: updatedUser.password,
      },
    });

  } catch (error) {
    console.error('Update Error:', error);
    res.status(500).json({ message: 'Error updating user' });
  }
};


