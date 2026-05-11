// Importing packages
import Joi from 'joi';
import { HttpStatusCode } from 'axios';
import { Request, Response } from 'express';

// Importing models
import userModel from '../models/user.model';

// Importing constants
import httpStatusConstant from '../constants/http-message.constant';
import responseMessageConstant from '../constants/response-message.constant';

/**
 * @description Save onboarding step data to the user document
 */
const handleSaveStep = async (req: Request, res: Response) => {
  try {
    const authUserId = res.locals.authUserId;
    const { currentStep, ...stepData } = req.body;

    const saveValidation = Joi.object({
      currentStep: Joi.number().min(1).max(5).required()
    }).unknown(true);

    const { error } = saveValidation.validate({ currentStep });

    if (error) {
      return res.status(HttpStatusCode.BadRequest).json({
        status: httpStatusConstant.BAD_REQUEST,
        code: HttpStatusCode.BadRequest,
        message: error.details[0]?.message.replace(/"/g, '')
      });
    }

    const document = await userModel.findOneAndUpdate(
      { userId: authUserId },
      {
        $set: {
          ...stepData,
          currentStep
        }
      },
      { new: true }
    );

    return res.status(HttpStatusCode.Ok).json({
      status: httpStatusConstant.OK,
      code: HttpStatusCode.Ok,
      message: responseMessageConstant.ONBOARDING_SAVED,
      data: { document }
    });
  } catch (err: any) {
    return res.status(HttpStatusCode.InternalServerError).json({
      status: httpStatusConstant.ERROR,
      code: HttpStatusCode.InternalServerError,
      message: err.message
    });
  }
};

/**
 * @description Fetch the user's onboarding data from user document
 */
const handleGetData = async (req: Request, res: Response) => {
  try {
    const authUserId = res.locals.authUserId;

    const document = await userModel.findOne({ userId: authUserId });

    return res.status(HttpStatusCode.Ok).json({
      status: httpStatusConstant.OK,
      code: HttpStatusCode.Ok,
      data: { document }
    });
  } catch (err: any) {
    return res.status(HttpStatusCode.InternalServerError).json({
      status: httpStatusConstant.ERROR,
      code: HttpStatusCode.InternalServerError,
      message: err.message
    });
  }
};

/**
 * @description Fetch the current step number for the user
 */
const handleGetCurrentStep = async (req: Request, res: Response) => {
  try {
    const authUserId = res.locals.authUserId;

    const document = await userModel.findOne({ userId: authUserId }).select('currentStep');

    const step = document?.currentStep ?? 1;

    return res.status(HttpStatusCode.Ok).json({
      status: httpStatusConstant.OK,
      code: HttpStatusCode.Ok,
      data: { step }
    });
  } catch (err: any) {
    return res.status(HttpStatusCode.InternalServerError).json({
      status: httpStatusConstant.ERROR,
      code: HttpStatusCode.InternalServerError,
      message: err.message
    });
  }
};

/**
 * @description Mark onboarding as complete
 */
const handleComplete = async (req: Request, res: Response) => {
  try {
    const authUserId = res.locals.authUserId;

    const updatedUser = await userModel.findOneAndUpdate(
      { userId: authUserId },
      { isOnboardingCompleted: true },
      { new: true }
    );

    return res.status(HttpStatusCode.Ok).json({
      status: httpStatusConstant.OK,
      code: HttpStatusCode.Ok,
      message: responseMessageConstant.ONBOARDING_COMPLETED,
      data: {
        profilePhoto: updatedUser?.profilePhoto,
        name: updatedUser?.name
      }
    });
  } catch (err: any) {
    return res.status(HttpStatusCode.InternalServerError).json({
      status: httpStatusConstant.ERROR,
      code: HttpStatusCode.InternalServerError,
      message: err.message
    });
  }
};

export default {
  handleSaveStep,
  handleGetData,
  handleGetCurrentStep,
  handleComplete
};
