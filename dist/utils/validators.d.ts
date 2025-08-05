import { UploadStsResponse } from '../types';
/**
 * 验证文件参数
 * @param file 要验证的文件对象
 * @throws {FileValidationError} 当文件参数无效时抛出
 */
export declare function validateFile(file: any): asserts file is File;
/**
 * 验证STS响应对象
 * @param stsResponse 要验证的STS响应对象
 * @throws {StsValidationError} 当STS响应对象无效时抛出
 */
export declare function validateStsResponse(stsResponse: any): asserts stsResponse is UploadStsResponse;
/**
 * 验证OSS前缀参数
 * @param ossPrefix 要验证的OSS前缀
 * @throws {ValidationError} 当OSS前缀参数无效时抛出
 */
export declare function validateOssPrefix(ossPrefix: any): asserts ossPrefix is string;
