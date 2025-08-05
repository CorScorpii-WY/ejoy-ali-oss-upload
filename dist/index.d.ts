import { UploadStsResponse, UploadResult } from './types';
import { ValidationError, FileValidationError, StsValidationError } from './errors/ValidationError';
export { ValidationError, FileValidationError, StsValidationError };
/**
 * 上传图片到OSS (使用PostObject方式)
 */
export declare function uploadImageToOSS(file: File, stsResponse: UploadStsResponse, ossPrefix?: string): Promise<UploadResult>;
export default uploadImageToOSS;
