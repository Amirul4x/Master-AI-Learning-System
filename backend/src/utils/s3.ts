import AWS from 'aws-sdk';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_TYPE = process.env.STORAGE_TYPE || 'local';
const LOCAL_STORAGE_PATH = process.env.LOCAL_STORAGE_PATH || './uploads';

// Configure AWS S3 if using cloud storage
const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION || 'us-east-1'
});

const S3_BUCKET = process.env.AWS_S3_BUCKET || '';

/**
 * Upload file to storage (local or S3)
 */
export const uploadFile = async (
  file: Express.Multer.File,
  folder: string = 'general'
): Promise<string> => {
  const fileName = `${folder}/${uuidv4()}-${file.originalname}`;

  if (STORAGE_TYPE === 's3') {
    return await uploadToS3(file.buffer, fileName, file.mimetype);
  } else {
    return await uploadToLocal(file.buffer, fileName);
  }
};

/**
 * Upload buffer to S3
 */
const uploadToS3 = async (
  buffer: Buffer,
  key: string,
  contentType: string
): Promise<string> => {
  if (!S3_BUCKET) {
    throw new Error('AWS_S3_BUCKET not configured');
  }

  const params: AWS.S3.PutObjectRequest = {
    Bucket: S3_BUCKET,
    Key: key,
    Body: buffer,
    ContentType: contentType,
    ACL: 'public-read'
  };

  try {
    const result = await s3.upload(params).promise();
    return result.Location;
  } catch (error) {
    console.error('S3 upload error:', error);
    throw new Error('Failed to upload to S3');
  }
};

/**
 * Upload buffer to local storage
 */
const uploadToLocal = async (buffer: Buffer, fileName: string): Promise<string> => {
  // Ensure upload directory exists
  const uploadDir = path.join(process.cwd(), LOCAL_STORAGE_PATH);
  const fileDir = path.join(uploadDir, path.dirname(fileName));
  
  if (!fs.existsSync(fileDir)) {
    fs.mkdirSync(fileDir, { recursive: true });
  }

  const filePath = path.join(uploadDir, fileName);
  
  fs.writeFileSync(filePath, buffer);

  // Return relative URL path
  return `/uploads/${fileName}`;
};

/**
 * Delete file from storage
 */
export const deleteFile = async (fileUrl: string): Promise<void> => {
  if (STORAGE_TYPE === 's3') {
    await deleteFromS3(fileUrl);
  } else {
    await deleteFromLocal(fileUrl);
  }
};

/**
 * Delete from S3
 */
const deleteFromS3 = async (fileUrl: string): Promise<void> => {
  if (!S3_BUCKET) {
    throw new Error('AWS_S3_BUCKET not configured');
  }

  // Extract key from URL
  const key = fileUrl.split(`${S3_BUCKET}/`)[1];

  const params: AWS.S3.DeleteObjectRequest = {
    Bucket: S3_BUCKET,
    Key: key
  };

  try {
    await s3.deleteObject(params).promise();
  } catch (error) {
    console.error('S3 delete error:', error);
    throw new Error('Failed to delete from S3');
  }
};

/**
 * Delete from local storage
 */
const deleteFromLocal = async (fileUrl: string): Promise<void> => {
  const filePath = path.join(process.cwd(), fileUrl);
  
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
};

/**
 * Get file URL (for local storage, ensure it's served correctly)
 */
export const getFileUrl = (fileName: string): string => {
  if (STORAGE_TYPE === 's3') {
    return `https://${S3_BUCKET}.s3.amazonaws.com/${fileName}`;
  } else {
    return `/uploads/${fileName}`;
  }
};
