import { UploadStsResponse } from '../types';
import { ValidationError, FileValidationError, StsValidationError } from '../errors/ValidationError';

/**
 * 验证文件参数
 * @param file 要验证的文件对象
 * @throws {FileValidationError} 当文件参数无效时抛出
 */
export function validateFile(file: any): asserts file is File {
  if (file === null || file === undefined) {
    throw new FileValidationError('文件参数不能为空');
  }
  
  if (!(file instanceof File)) {
    throw new FileValidationError('参数必须是File类型');
  }
}

/**
 * 验证STS响应对象
 * @param stsResponse 要验证的STS响应对象
 * @throws {StsValidationError} 当STS响应对象无效时抛出
 */
export function validateStsResponse(stsResponse: any): asserts stsResponse is UploadStsResponse {
  if (!stsResponse || typeof stsResponse !== 'object') {
    throw new StsValidationError('STS响应参数必须是一个对象');
  }

  const requiredFields: Array<keyof UploadStsResponse> = [
    'ossEndpoint',
    'bucketName',
    'accessKeyId',
    'accessKeySecret',
    'securityToken',
    'expiration',
    'path'
  ];

  for (const field of requiredFields) {
    if (typeof stsResponse[field] !== 'string' || !stsResponse[field]) {
      throw new StsValidationError(`STS响应参数中的 ${field} 必须是非空字符串`);
    }
  }
}

/**
 * 验证OSS前缀参数
 * @param ossPrefix 要验证的OSS前缀
 * @throws {ValidationError} 当OSS前缀参数无效时抛出
 */
export function validateOssPrefix(ossPrefix: any): asserts ossPrefix is string {
  if (typeof ossPrefix !== 'string') {
    throw new ValidationError('OSS前缀参数必须是非空字符串');
  }
}