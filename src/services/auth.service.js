import { User } from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";


export const registerService = async (data) => {
  const { name, email, password } = data;
  const existingUser = await User.findOne({ email });

  if (existingUser) {
     throw {
      statusCode: 400,
      message: "Email already exists",
    };
  }
  const user = await User.create({
    name,
    email,
    password,
  });

  return user;
};


export const loginService = async (data) => {

  const { email, password } = data;

  // include password for comparison
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw {
      statusCode: 404,
      message: "User not registered",
    };
  }

  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    throw {
      statusCode: 401,
      message: "Invalid credentials",
    };
  }

  const token = generateToken(user);

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  };
};