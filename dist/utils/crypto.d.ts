import { type IHasher } from 'hash-wasm';
export declare function initCrypto(): Promise<{
    sha1: IHasher;
}>;
export declare function getSHA1Hasher(): IHasher;
