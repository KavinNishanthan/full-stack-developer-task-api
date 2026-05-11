// Importing packges
import Joi from 'joi';
import bcrypt from 'bcryptjs';
import { HttpStatusCode } from 'axios';
import { Request, Response } from 'express';

// Importing helpers
import { generateUUID } from '../helpers/uuid.helper';
import { setAuthCookie } from '../helpers/cookie.helper';

// Importing models
import userModel from '../models/user.model';

// Importing constants
import httpStatusConstant from '../constants/http-message.constant';
import responseMessageConstant from '../constants/response-message.constant';

/**
 * @description This function is used to handle user registration
 */

const handleRegister = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    const userValidation = Joi.object({
      name: Joi.string().required(),
      email: Joi.string().required(),
      password: Joi.string().required()
    });

    const { error } = userValidation.validate(req.body);

    if (error) {
      return res.status(HttpStatusCode.BadRequest).json({
        status: httpStatusConstant.BAD_REQUEST,
        code: HttpStatusCode.BadRequest,
        message: error.details[0]?.message.replace(/"/g, '')
      });
    }

    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(HttpStatusCode.Conflict).json({
        status: httpStatusConstant.CONFLICT,
        code: HttpStatusCode.Conflict,
        message: responseMessageConstant.USER_ALREADY_EXISTS
      });
    }

    const encryptedPassword = await bcrypt.hash(password, 10);

    const generatedUserId = generateUUID();

    await userModel.create({
      userId: generatedUserId,
      email,
      name,
      password: encryptedPassword,
      isOnboardingCompleted: false
    });

    return res.status(HttpStatusCode.Ok).json({
      status: httpStatusConstant.OK,
      code: HttpStatusCode.Ok,
      message: responseMessageConstant.USER_CREATED
    });
  } catch (err: any) {
    res.status(HttpStatusCode.InternalServerError).json({
      status: httpStatusConstant.ERROR,
      code: HttpStatusCode.InternalServerError,
      message: err.message
    });
  }
};

/**
 * @description This function is used to handle user login
 */

const handleLogin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const loginValidation = Joi.object({
      email: Joi.string().required(),
      password: Joi.string().required()
    });

    const { error } = loginValidation.validate(req.body);

    if (error) {
      return res.status(HttpStatusCode.BadRequest).json({
        status: httpStatusConstant.BAD_REQUEST,
        code: HttpStatusCode.BadRequest,
        message: error.details[0]?.message.replace(/"/g, '')
      });
    }

    const user = await userModel.findOne({ email }).select('+password');

    if (!user) {
      return res.status(HttpStatusCode.NotFound).json({
        status: httpStatusConstant.NOT_FOUND,
        code: HttpStatusCode.NotFound,
        message: responseMessageConstant.USER_NOT_FOUND
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password as string);

    if (!isPasswordValid) {
      return res.status(HttpStatusCode.Unauthorized).json({
        status: httpStatusConstant.UNAUTHORIZED,
        code: HttpStatusCode.Unauthorized,
        message: responseMessageConstant.INVALID_CREDENTIALS
      });
    }

    setAuthCookie(res, user.userId!, user.email!);

    const { password: _pwd, ...userData } = user.toObject();

    return res.status(HttpStatusCode.Ok).json({
      status: httpStatusConstant.OK,
      code: HttpStatusCode.Ok,
      message: responseMessageConstant.LOGIN_SUCCESS,
      data: {
        ...userData,
        isOnboardingCompleted: user.isOnboardingCompleted ?? false
      }
    });
  } catch (err: any) {
    return res.status(HttpStatusCode.InternalServerError).json({
      status: httpStatusConstant.ERROR,
      code: HttpStatusCode.InternalServerError,
      message: err?.message
    });
  }
};

/**
 * @description Verify the current session and return user data
 */
const handleVerify = async (_req: Request, res: Response) => {
  try {
    const userId = res.locals.authUserId;

    const user = await userModel.findOne({ userId });

    if (!user) {
      return res.status(HttpStatusCode.NotFound).json({
        status: httpStatusConstant.NOT_FOUND,
        code: HttpStatusCode.NotFound,
        message: responseMessageConstant.USER_NOT_FOUND
      });
    }

    const { password: _pwd, ...userData } = user.toObject();

    return res.status(HttpStatusCode.Ok).json({
      status: httpStatusConstant.OK,
      code: HttpStatusCode.Ok,
      message: 'Session valid',
      data: {
        ...userData,
        isOnboardingCompleted: user.isOnboardingCompleted ?? false
      }
    });
  } catch (err: any) {
    return res.status(HttpStatusCode.InternalServerError).json({
      status: httpStatusConstant.ERROR,
      code: HttpStatusCode.InternalServerError,
      message: err?.message
    });
  }
};

export default {
  handleRegister,
  handleLogin,
  handleVerify
};
