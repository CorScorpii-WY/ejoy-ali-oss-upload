/**
 * 基础验证错误类
 */
export declare class ValidationError extends Error {
    constructor(message: string);
}
/**
 * 文件验证错误类
 */
export declare class FileValidationError extends ValidationError {
    constructor(message: string);
}
/**
 * STS验证错误类
 */
export declare class StsValidationError extends ValidationError {
    constructor(message: string);
}
