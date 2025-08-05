import { UploadStsResponse, UploadResult } from './types';
/**
 * 上传图片到OSS (使用PostObject方式)
 */
export declare function uploadImageToOSS(file: File, stsResponse: UploadStsResponse, ossPrefix?: string): Promise<UploadResult>;
