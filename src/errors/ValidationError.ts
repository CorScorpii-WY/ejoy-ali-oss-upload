/**
 * 基础验证错误类
 */
export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
    
    // 确保原型链正确
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}

/**
 * 文件验证错误类
 */
export class FileValidationError extends ValidationError {
  constructor(message: string) {
    super(message);
    this.name = 'FileValidationError';
    
    // 确保原型链正确
    Object.setPrototypeOf(this, FileValidationError.prototype);
  }
}

/**
 * STS验证错误类
 */
export class StsValidationError extends ValidationError {
  constructor(message: string) {
    super(message);
    this.name = 'StsValidationError';
    
    // 确保原型链正确
    Object.setPrototypeOf(this, StsValidationError.prototype);
  }
}