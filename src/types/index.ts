// 导出自定义错误类
export { ValidationError, FileValidationError, StsValidationError } from '../errors/ValidationError';

// STS响应接口
export interface UploadStsResponse {
  ossEndpoint: string;
  bucketName: string;
  accessKeyId: string;
  accessKeySecret: string;
  securityToken: string;
  expiration: string;
  path: string;
}

// 文件验证结果接口
export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

// 上传结果接口
export interface UploadResult {
  success: boolean;
  url?: string;
  error?: string;
}

// OSS PostObject Policy接口
export interface OSSPolicy {
  expiration: string;
  conditions: Array<string | number | object>[];
}

// OSS PostObject签名结果接口
export interface OSSSignatureResult {
  policy: string;
  signature: string;
  accessKeyId: string;
  securityToken: string;
  host: string;
  key: string;
}