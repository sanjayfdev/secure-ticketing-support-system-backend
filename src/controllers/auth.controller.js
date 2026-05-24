import { User } from "../models/user.model.js";
import { loginService, registerService } from "../services/auth.service.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import generateToken from "../utils/generateToken.js";

// REGISTER
export const register = asyncHandler(async (req, res) => {

  const user = await registerService(req.body);

  if (!user) {
    throw new ApiError(
      400,
      "Failed to register user"
    );
  }

  return res
    .status(201)
    .json(
      new ApiResponse(
        201,
        "User registered successfully",
        user
      )
    );
});

// LOGIN
export const login = asyncHandler(async (req, res) => {

  const { token, user } = await loginService(req.body);

  if (!token || !user) {
    throw new ApiError(
      401,
      "Invalid email or password"
    );
  }

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        "Login successful",
        {
          token,
          user,
        }
      )
    );
});