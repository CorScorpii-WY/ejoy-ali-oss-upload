export { ValidationError, FileValidationError, StsValidationError } from '../errors/ValidationError';
export interface UploadStsResponse {
    ossEndpoint: string;
    bucketName: string;
    accessKeyId: string;
    accessKeySecret: string;
    securityToken: string;
    expiration: string;
    path: string;
}
export interface FileValidationResult {
    valid: boolean;
    error?: string;
}
export interface UploadResult {
    success: boolean;
    url?: string;
    error?: string;
}
export interface OSSPolicy {
    expiration: string;
    conditions: Array<string | number | object>[];
}
export interface OSSSignatureResult {
    policy: string;
    signature: string;
    accessKeyId: string;
    securityToken: string;
    host: string;
    key: string;
}
