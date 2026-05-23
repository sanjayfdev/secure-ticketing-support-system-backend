import { User } from "../models/user.model.js";
import { registerService } from "../services/auth.service.js";
import asyncHandler from "../utils/asyncHandler.js";
import generateToken from "../utils/generateToken.js";


export const register = asyncHandler(async (req, res, next) => {

    // const { name, email, password } = req.body;
    const data = registerService(req.body);
//   const existingUser = await User.findOne({ email });

//   if (existingUser) {
//     return res.status(400).json({
//       message: "Email already exists",
//     });
//   }

//   const user = await User.create({
//     name,
//     email,
//     password,
//   });

//   const token = generateToken(user);

  res.status(201).json({
    success: true,
    token : data.token,
    user: data.user,
  });
});

export const login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({
      message: "Invalid credentials",
    });
  }

  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    return res.status(400).json({
      message: "Invalid credentials",
    });
  }

  const token = generateToken(user);

  res.status(200).json({
    success: true,
    token,
    user,
  });
});