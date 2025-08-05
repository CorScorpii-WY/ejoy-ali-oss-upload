import { createSHA1, type IHasher } from 'hash-wasm';

let sha1: IHasher;

export async function initCrypto(): Promise<{ sha1: IHasher }> {
  sha1 = await createSHA1();
  return { sha1 };
}

export function getSHA1Hasher(): IHasher {
  sha1.init();
  return sha1;
}