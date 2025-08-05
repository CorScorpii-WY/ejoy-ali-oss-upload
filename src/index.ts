import { getSHA1Hasher } from './utils/crypto';
import { createHMAC } from 'hash-wasm';
import ky from 'ky';
import { UploadStsResponse, FileValidationResult, UploadResult, OSSPolicy, OSSSignatureResult } from './types';
import { validateFile, validateStsResponse, validateOssPrefix } from './utils/validators';
import { ValidationError, FileValidationError, StsValidationError } from './errors/ValidationError';

// 导出错误类，方便用户捕获特定类型的错误
export { ValidationError, FileValidationError, StsValidationError };

// 支持的图片格式
const SUPPORTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

// 最大文件大小 (10MB)
const MAX_FILE_SIZE = 10 * 1024 * 1024;

/**
 * 生成ISO8601格式的时间字符串
 */
function generateISO8601Time(seconds: number): string {
  const now = new Date();
  now.setTime(now.getTime() + seconds * 1000);
  return now.toISOString();
}

/**
 * 使用HMAC-SHA1算法生成签名
 */
async function generateHMACSignature(data: string, secret: string): Promise<string> {
  const sha1 = getSHA1Hasher();
  const hmac = await createHMAC(Promise.resolve(sha1), secret);

  // 计算HMAC
  hmac.init();
  hmac.update(data);
  const signatureArray = hmac.digest('binary') as Uint8Array;

  // 转换为Base64
  let binary = '';
  for (let i = 0; i < signatureArray.length; i++) {
    binary += String.fromCharCode(signatureArray[i]);
  }
  return btoa(binary);
}

/**
 * 生成OSS PostObject Policy
 */
function generateOSSPolicy(expireTime: number = 3600): OSSPolicy {
  const expiration = generateISO8601Time(expireTime);

  const policy: OSSPolicy = {
    expiration,
    conditions: [
      ['content-length-range', 0, MAX_FILE_SIZE],
      ['starts-with', '$key', ''],
      ['eq', '$success_action_status', '200']
    ]
  };

  return policy;
}

/**
 * 生成OSS PostObject签名信息
 */
async function generateOSSSignature(
  stsResponse: UploadStsResponse,
  fileName: string
): Promise<OSSSignatureResult> {
  const policy = generateOSSPolicy();
  const policyBase64 = btoa(JSON.stringify(policy));

  // 使用AccessKey Secret生成签名
  const signature = await generateHMACSignature(policyBase64, stsResponse.accessKeySecret);

  // 构建OSS URL
  const host = `https://${stsResponse.bucketName}.${stsResponse.ossEndpoint}`;

  // 生成完整的对象key
  const timestamp = Date.now();
  const fileExtension = fileName.split('.').pop() || 'jpg';
  const key = `${stsResponse.path}/${fileName}_${timestamp}.${fileExtension}`;

  return {
    policy: policyBase64,
    signature,
    accessKeyId: stsResponse.accessKeyId,
    securityToken: stsResponse.securityToken,
    host,
    key
  };
}

/**
 * 创建OSS PostObject的FormData
 */
function createOSSFormData(file: File, signatureResult: OSSSignatureResult): FormData {
  const formData = new FormData();

  // 添加必需的字段（file必须是最后一个）
  formData.append('key', signatureResult.key);
  formData.append('policy', signatureResult.policy);
  formData.append('OSSAccessKeyId', signatureResult.accessKeyId);
  formData.append('signature', signatureResult.signature);
  formData.append('success_action_status', '200');
  formData.append('x-oss-security-token', signatureResult.securityToken);

  formData.append('file', file);

  return formData;
}

/**
 * 验证图片文件
 */
function validateImageFile(file: File): FileValidationResult {
  // 检查文件类型
  if (!SUPPORTED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: '不支持的文件格式，请选择 JPG, PNG 或 WebP 格式的图片'
    };
  }

  // 检查文件大小
  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: '文件大小超过限制，请选择小于 10MB 的图片'
    };
  }

  return { valid: true };
}

/**
 * 上传图片到OSS (使用PostObject方式)
 */
export async function uploadImageToOSS(file: File, stsResponse: UploadStsResponse, ossPrefix: string): Promise<UploadResult> {
  try {
    // 强类型参数验证
    validateFile(file);
    validateStsResponse(stsResponse);
    validateOssPrefix(ossPrefix);
    
    // 业务逻辑验证
    const validation = validateImageFile(file);
    if (!validation.valid) {
      return {
        success: false,
        error: validation.error
      };
    }

    // 2. 生成OSS PostObject签名信息
    const signatureResult = await generateOSSSignature(stsResponse, file.name);

    // 3. 创建FormData
    const formData = createOSSFormData(file, signatureResult);

    // 4. 使用PostObject方式上传到OSS
    const response = await ky.post(signatureResult.host, {
      body: formData,
      timeout: 30000, // 30秒超时
      throwHttpErrors: false // 不自动抛出HTTP错误，手动处理
    });

    if (response.status === 200 || response.status === 204) {
      return {
        success: true,
        url: `${ossPrefix}${signatureResult.key}`
      };
    } else {
      // 尝试解析OSS错误响应
      let errorMessage = `OSS upload failed with status: ${response.status}`;
      try {
        const errorText = await response.text();
        if (errorText) {
          // OSS错误响应通常是XML格式，提取错误信息
          const codeMatch = errorText.match(/<Code>(.*?)<\/Code>/);
          const messageMatch = errorText.match(/<Message>(.*?)<\/Message>/);

          if (codeMatch && messageMatch) {
            errorMessage = `${codeMatch[1]}: ${messageMatch[1]}`;
          }
        }
      } catch (parseError) {
        console.warn('Failed to parse OSS error response:', parseError);
      }

      throw new Error(errorMessage);
    }
  } catch (error) {
    console.error('photo upload error:', error);

    // 处理不同类型的错误
    let errorMessage = 'upload failed, please try again';

    if (error instanceof ValidationError) {
      // 参数验证错误，直接返回验证错误信息
      return {
        success: false,
        error: error.message
      };
    } else if (error instanceof Error) {
      // 网络错误或其他已知错误
      if (error.message.includes('timeout') || error.message.includes('network')) {
        errorMessage = 'network connection failed, please check your network and try again';
      } else if (error.message.includes('FileAlreadyExists')) {
        errorMessage = 'file already exists, please rename the file and try again';
      } else if (error.message.includes('EntityTooLarge')) {
        errorMessage = 'file size exceeds the maximum limit';
      } else if (error.message.includes('InvalidArgument')) {
        errorMessage = 'invalid file format or parameters';
      } else {
        errorMessage = error.message;
      }
    }

    return {
      success: false,
      error: errorMessage
    };
  }
}

// 为了向后兼容，提供默认导出
export default uploadImageToOSS;
