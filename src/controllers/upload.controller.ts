// Importing packages
import { Request, Response } from 'express';
import { HttpStatusCode } from 'axios';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';

// Importing configs
import s3Client from '../configs/s3.config';

// Importing constants
import httpStatusConstant from '../constants/http-message.constant';

const BUCKET_NAME = process.env.AWS_S3_BUCKET || 'full-stack-task-record';
const REGION = process.env.AWS_REGION || 'ap-southeast-2';

/**
 * @description Upload profile photo to S3 and return the public URL
 */
const handleUploadProfilePhoto = async (req: Request, res: Response) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(HttpStatusCode.BadRequest).json({
        status: httpStatusConstant.BAD_REQUEST,
        code: HttpStatusCode.BadRequest,
        message: 'No file uploaded'
      });
    }

    const fileExtension = path.extname(file.originalname);
    const key = `${uuidv4()}${fileExtension}`;

    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype
    });

    await s3Client.send(command);

    const fileUrl = `https://${BUCKET_NAME}.s3.${REGION}.amazonaws.com/${key}`;

    return res.status(HttpStatusCode.Ok).json({
      status: httpStatusConstant.OK,
      code: HttpStatusCode.Ok,
      message: 'Profile photo uploaded successfully',
      data: { url: fileUrl }
    });
  } catch (err: any) {
    console.error('[Upload] S3 upload failed:', err);
    return res.status(HttpStatusCode.InternalServerError).json({
      status: httpStatusConstant.ERROR,
      code: HttpStatusCode.InternalServerError,
      message: err.message
    });
  }
};

export default {
  handleUploadProfilePhoto
};
