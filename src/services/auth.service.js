import { User } from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";

export const registerService = async (data)=>{
      const { name, email, password } = data;
    
      const existingUser = await User.findOne({ email });
    
      if (existingUser) {
        return res.status(400).json({
          message: "Email already exists",
        });
      }
    
      const user = await User.create({
        name,
        email,
        password,
      });
    
      const token = generateToken(user);
      return {
        user,
        token,
      }
}