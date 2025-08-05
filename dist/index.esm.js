//#region node_modules/.pnpm/hash-wasm@4.12.0/node_modules/hash-wasm/dist/index.esm.js
/******************************************************************************

Copyright (c) Microsoft Corporation.



Permission to use, copy, modify, and/or distribute this software for any

purpose with or without fee is hereby granted.



THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH

REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY

AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,

INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM

LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR

OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR

PERFORMANCE OF THIS SOFTWARE.

***************************************************************************** */
function __awaiter(thisArg, _arguments, P, generator) {
	function adopt(value) {
		return value instanceof P ? value : new P(function(resolve) {
			resolve(value);
		});
	}
	return new (P || (P = Promise))(function(resolve, reject) {
		function fulfilled(value) {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		}
		function rejected(value) {
			try {
				step(generator["throw"](value));
			} catch (e) {
				reject(e);
			}
		}
		function step(result) {
			result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
		}
		step((generator = generator.apply(thisArg, _arguments || [])).next());
	});
}
var Mutex = class {
	constructor() {
		this.mutex = Promise.resolve();
	}
	lock() {
		let begin = () => {};
		this.mutex = this.mutex.then(() => new Promise(begin));
		return new Promise((res) => {
			begin = res;
		});
	}
	dispatch(fn) {
		return __awaiter(this, void 0, void 0, function* () {
			const unlock = yield this.lock();
			try {
				return yield Promise.resolve(fn());
			} finally {
				unlock();
			}
		});
	}
};
var _a;
function getGlobal() {
	if (typeof globalThis !== "undefined") return globalThis;
	if (typeof self !== "undefined") return self;
	if (typeof window !== "undefined") return window;
	return global;
}
const globalObject = getGlobal();
const nodeBuffer = (_a = globalObject.Buffer) !== null && _a !== void 0 ? _a : null;
const textEncoder = globalObject.TextEncoder ? new globalObject.TextEncoder() : null;
const alpha = "a".charCodeAt(0) - 10;
const digit = "0".charCodeAt(0);
const getUInt8Buffer = nodeBuffer !== null ? (data) => {
	if (typeof data === "string") {
		const buf = nodeBuffer.from(data, "utf8");
		return new Uint8Array(buf.buffer, buf.byteOffset, buf.length);
	}
	if (nodeBuffer.isBuffer(data)) return new Uint8Array(data.buffer, data.byteOffset, data.length);
	if (ArrayBuffer.isView(data)) return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
	throw new Error("Invalid data type!");
} : (data) => {
	if (typeof data === "string") return textEncoder.encode(data);
	if (ArrayBuffer.isView(data)) return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
	throw new Error("Invalid data type!");
};
const base64Chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const base64Lookup = new Uint8Array(256);
for (let i = 0; i < 64; i++) base64Lookup[base64Chars.charCodeAt(i)] = i;
const MAX_HEAP = 16 * 1024;
const wasmMutex = new Mutex();
const mutex$l = new Mutex();
const mutex$k = new Mutex();
const mutex$j = new Mutex();
const mutex$i = new Mutex();
const mutex$h = new Mutex();
const mutex$g = new Mutex();
const polyBuffer = new Uint8Array(8);
const mutex$f = new Mutex();
const mutex$e = new Mutex();
const mutex$d = new Mutex();
const mutex$c = new Mutex();
const mutex$b = new Mutex();
const mutex$a = new Mutex();
const mutex$9 = new Mutex();
const mutex$8 = new Mutex();
const mutex$7 = new Mutex();
const mutex$6 = new Mutex();
const mutex$5 = new Mutex();
const seedBuffer$2 = new Uint8Array(8);
const mutex$4 = new Mutex();
const seedBuffer$1 = new Uint8Array(8);
const mutex$3 = new Mutex();
const seedBuffer = new Uint8Array(8);
const mutex$2 = new Mutex();
function calculateKeyBuffer(hasher, key) {
	const { blockSize } = hasher;
	const buf = getUInt8Buffer(key);
	if (buf.length > blockSize) {
		hasher.update(buf);
		const uintArr = hasher.digest("binary");
		hasher.init();
		return uintArr;
	}
	return new Uint8Array(buf.buffer, buf.byteOffset, buf.length);
}
function calculateHmac(hasher, key) {
	hasher.init();
	const { blockSize } = hasher;
	const keyBuf = calculateKeyBuffer(hasher, key);
	const keyBuffer = new Uint8Array(blockSize);
	keyBuffer.set(keyBuf);
	const opad = new Uint8Array(blockSize);
	for (let i = 0; i < blockSize; i++) {
		const v = keyBuffer[i];
		opad[i] = v ^ 92;
		keyBuffer[i] = v ^ 54;
	}
	hasher.update(keyBuffer);
	const obj = {
		init: () => {
			hasher.init();
			hasher.update(keyBuffer);
			return obj;
		},
		update: (data) => {
			hasher.update(data);
			return obj;
		},
		digest: ((outputType) => {
			const uintArr = hasher.digest("binary");
			hasher.init();
			hasher.update(opad);
			hasher.update(uintArr);
			return hasher.digest(outputType);
		}),
		save: () => {
			throw new Error("save() not supported");
		},
		load: () => {
			throw new Error("load() not supported");
		},
		blockSize: hasher.blockSize,
		digestSize: hasher.digestSize
	};
	return obj;
}
/**
* Calculates HMAC hash
* @param hash Hash algorithm to use. It has to be the return value of a function like createSHA1()
* @param key Key (string, Buffer or TypedArray)
*/
function createHMAC(hash, key) {
	if (!hash || !hash.then) throw new Error("Invalid hash function is provided! Usage: createHMAC(createMD5(), \"key\").");
	return hash.then((hasher) => calculateHmac(hasher, key));
}
const mutex$1 = new Mutex();
const mutex = new Mutex();

//#endregion
//#region src/utils/crypto.ts
let sha1;
function getSHA1Hasher() {
	sha1.init();
	return sha1;
}

//#endregion
//#region node_modules/.pnpm/ky@1.8.2/node_modules/ky/distribution/errors/HTTPError.js
var HTTPError = class extends Error {
	response;
	request;
	options;
	constructor(response, request, options) {
		const code = response.status || response.status === 0 ? response.status : "";
		const title = response.statusText || "";
		const status = `${code} ${title}`.trim();
		const reason = status ? `status code ${status}` : "an unknown error";
		super(`Request failed with ${reason}: ${request.method} ${request.url}`);
		this.name = "HTTPError";
		this.response = response;
		this.request = request;
		this.options = options;
	}
};

//#endregion
//#region node_modules/.pnpm/ky@1.8.2/node_modules/ky/distribution/errors/TimeoutError.js
var TimeoutError = class extends Error {
	request;
	constructor(request) {
		super(`Request timed out: ${request.method} ${request.url}`);
		this.name = "TimeoutError";
		this.request = request;
	}
};

//#endregion
//#region node_modules/.pnpm/ky@1.8.2/node_modules/ky/distribution/core/constants.js
const supportsRequestStreams = (() => {
	let duplexAccessed = false;
	let hasContentType = false;
	const supportsReadableStream = typeof globalThis.ReadableStream === "function";
	const supportsRequest = typeof globalThis.Request === "function";
	if (supportsReadableStream && supportsRequest) try {
		hasContentType = new globalThis.Request("https://empty.invalid", {
			body: new globalThis.ReadableStream(),
			method: "POST",
			get duplex() {
				duplexAccessed = true;
				return "half";
			}
		}).headers.has("Content-Type");
	} catch (error) {
		if (error instanceof Error && error.message === "unsupported BodyInit type") return false;
		throw error;
	}
	return duplexAccessed && !hasContentType;
})();
const supportsAbortController = typeof globalThis.AbortController === "function";
const supportsAbortSignal = typeof globalThis.AbortSignal === "function" && typeof globalThis.AbortSignal.any === "function";
const supportsResponseStreams = typeof globalThis.ReadableStream === "function";
const supportsFormData = typeof globalThis.FormData === "function";
const requestMethods = [
	"get",
	"post",
	"put",
	"patch",
	"head",
	"delete"
];
const validate = () => void 0;
validate();
const responseTypes = {
	json: "application/json",
	text: "text/*",
	formData: "multipart/form-data",
	arrayBuffer: "*/*",
	blob: "*/*"
};
const maxSafeTimeout = 2147483647;
const usualFormBoundarySize = new TextEncoder().encode("------WebKitFormBoundaryaxpyiPgbbPti10Rw").length;
const stop = Symbol("stop");
const kyOptionKeys = {
	json: true,
	parseJson: true,
	stringifyJson: true,
	searchParams: true,
	prefixUrl: true,
	retry: true,
	timeout: true,
	hooks: true,
	throwHttpErrors: true,
	onDownloadProgress: true,
	onUploadProgress: true,
	fetch: true
};
const requestOptionsRegistry = {
	method: true,
	headers: true,
	body: true,
	mode: true,
	credentials: true,
	cache: true,
	redirect: true,
	referrer: true,
	referrerPolicy: true,
	integrity: true,
	keepalive: true,
	signal: true,
	window: true,
	dispatcher: true,
	duplex: true,
	priority: true
};

//#endregion
//#region node_modules/.pnpm/ky@1.8.2/node_modules/ky/distribution/utils/body.js
const getBodySize = (body) => {
	if (!body) return 0;
	if (body instanceof FormData) {
		let size = 0;
		for (const [key, value] of body) {
			size += usualFormBoundarySize;
			size += new TextEncoder().encode(`Content-Disposition: form-data; name="${key}"`).length;
			size += typeof value === "string" ? new TextEncoder().encode(value).length : value.size;
		}
		return size;
	}
	if (body instanceof Blob) return body.size;
	if (body instanceof ArrayBuffer) return body.byteLength;
	if (typeof body === "string") return new TextEncoder().encode(body).length;
	if (body instanceof URLSearchParams) return new TextEncoder().encode(body.toString()).length;
	if ("byteLength" in body) return body.byteLength;
	if (typeof body === "object" && body !== null) try {
		const jsonString = JSON.stringify(body);
		return new TextEncoder().encode(jsonString).length;
	} catch {
		return 0;
	}
	return 0;
};
const streamResponse = (response, onDownloadProgress) => {
	const totalBytes = Number(response.headers.get("content-length")) || 0;
	let transferredBytes = 0;
	if (response.status === 204) {
		if (onDownloadProgress) onDownloadProgress({
			percent: 1,
			totalBytes,
			transferredBytes
		}, new Uint8Array());
		return new Response(null, {
			status: response.status,
			statusText: response.statusText,
			headers: response.headers
		});
	}
	return new Response(new ReadableStream({ async start(controller) {
		const reader = response.body.getReader();
		if (onDownloadProgress) onDownloadProgress({
			percent: 0,
			transferredBytes: 0,
			totalBytes
		}, new Uint8Array());
		async function read() {
			const { done, value } = await reader.read();
			if (done) {
				controller.close();
				return;
			}
			if (onDownloadProgress) {
				transferredBytes += value.byteLength;
				const percent = totalBytes === 0 ? 0 : transferredBytes / totalBytes;
				onDownloadProgress({
					percent,
					transferredBytes,
					totalBytes
				}, value);
			}
			controller.enqueue(value);
			await read();
		}
		await read();
	} }), {
		status: response.status,
		statusText: response.statusText,
		headers: response.headers
	});
};
const streamRequest = (request, onUploadProgress) => {
	const totalBytes = getBodySize(request.body);
	let transferredBytes = 0;
	return new Request(request, {
		duplex: "half",
		body: new ReadableStream({ async start(controller) {
			const reader = request.body instanceof ReadableStream ? request.body.getReader() : new Response("").body.getReader();
			async function read() {
				const { done, value } = await reader.read();
				if (done) {
					if (onUploadProgress) onUploadProgress({
						percent: 1,
						transferredBytes,
						totalBytes: Math.max(totalBytes, transferredBytes)
					}, new Uint8Array());
					controller.close();
					return;
				}
				transferredBytes += value.byteLength;
				let percent = totalBytes === 0 ? 0 : transferredBytes / totalBytes;
				if (totalBytes < transferredBytes || percent === 1) percent = .99;
				if (onUploadProgress) onUploadProgress({
					percent: Number(percent.toFixed(2)),
					transferredBytes,
					totalBytes
				}, value);
				controller.enqueue(value);
				await read();
			}
			await read();
		} })
	});
};

//#endregion
//#region node_modules/.pnpm/ky@1.8.2/node_modules/ky/distribution/utils/is.js
const isObject = (value) => value !== null && typeof value === "object";

//#endregion
//#region node_modules/.pnpm/ky@1.8.2/node_modules/ky/distribution/utils/merge.js
const validateAndMerge = (...sources) => {
	for (const source of sources) if ((!isObject(source) || Array.isArray(source)) && source !== void 0) throw new TypeError("The `options` argument must be an object");
	return deepMerge({}, ...sources);
};
const mergeHeaders = (source1 = {}, source2 = {}) => {
	const result = new globalThis.Headers(source1);
	const isHeadersInstance = source2 instanceof globalThis.Headers;
	const source = new globalThis.Headers(source2);
	for (const [key, value] of source.entries()) if (isHeadersInstance && value === "undefined" || value === void 0) result.delete(key);
	else result.set(key, value);
	return result;
};
function newHookValue(original, incoming, property) {
	return Object.hasOwn(incoming, property) && incoming[property] === void 0 ? [] : deepMerge(original[property] ?? [], incoming[property] ?? []);
}
const mergeHooks = (original = {}, incoming = {}) => ({
	beforeRequest: newHookValue(original, incoming, "beforeRequest"),
	beforeRetry: newHookValue(original, incoming, "beforeRetry"),
	afterResponse: newHookValue(original, incoming, "afterResponse"),
	beforeError: newHookValue(original, incoming, "beforeError")
});
const deepMerge = (...sources) => {
	let returnValue = {};
	let headers = {};
	let hooks = {};
	for (const source of sources) if (Array.isArray(source)) {
		if (!Array.isArray(returnValue)) returnValue = [];
		returnValue = [...returnValue, ...source];
	} else if (isObject(source)) {
		for (let [key, value] of Object.entries(source)) {
			if (isObject(value) && key in returnValue) value = deepMerge(returnValue[key], value);
			returnValue = {
				...returnValue,
				[key]: value
			};
		}
		if (isObject(source.hooks)) {
			hooks = mergeHooks(hooks, source.hooks);
			returnValue.hooks = hooks;
		}
		if (isObject(source.headers)) {
			headers = mergeHeaders(headers, source.headers);
			returnValue.headers = headers;
		}
	}
	return returnValue;
};

//#endregion
//#region node_modules/.pnpm/ky@1.8.2/node_modules/ky/distribution/utils/normalize.js
const normalizeRequestMethod = (input) => requestMethods.includes(input) ? input.toUpperCase() : input;
const retryMethods = [
	"get",
	"put",
	"head",
	"delete",
	"options",
	"trace"
];
const retryStatusCodes = [
	408,
	413,
	429,
	500,
	502,
	503,
	504
];
const retryAfterStatusCodes = [
	413,
	429,
	503
];
const defaultRetryOptions = {
	limit: 2,
	methods: retryMethods,
	statusCodes: retryStatusCodes,
	afterStatusCodes: retryAfterStatusCodes,
	maxRetryAfter: Number.POSITIVE_INFINITY,
	backoffLimit: Number.POSITIVE_INFINITY,
	delay: (attemptCount) => .3 * 2 ** (attemptCount - 1) * 1e3
};
const normalizeRetryOptions = (retry = {}) => {
	if (typeof retry === "number") return {
		...defaultRetryOptions,
		limit: retry
	};
	if (retry.methods && !Array.isArray(retry.methods)) throw new Error("retry.methods must be an array");
	if (retry.statusCodes && !Array.isArray(retry.statusCodes)) throw new Error("retry.statusCodes must be an array");
	return {
		...defaultRetryOptions,
		...retry
	};
};

//#endregion
//#region node_modules/.pnpm/ky@1.8.2/node_modules/ky/distribution/utils/timeout.js
async function timeout(request, init, abortController, options) {
	return new Promise((resolve, reject) => {
		const timeoutId = setTimeout(() => {
			if (abortController) abortController.abort();
			reject(new TimeoutError(request));
		}, options.timeout);
		options.fetch(request, init).then(resolve).catch(reject).then(() => {
			clearTimeout(timeoutId);
		});
	});
}

//#endregion
//#region node_modules/.pnpm/ky@1.8.2/node_modules/ky/distribution/utils/delay.js
async function delay(ms, { signal }) {
	return new Promise((resolve, reject) => {
		if (signal) {
			signal.throwIfAborted();
			signal.addEventListener("abort", abortHandler, { once: true });
		}
		function abortHandler() {
			clearTimeout(timeoutId);
			reject(signal.reason);
		}
		const timeoutId = setTimeout(() => {
			signal?.removeEventListener("abort", abortHandler);
			resolve();
		}, ms);
	});
}

//#endregion
//#region node_modules/.pnpm/ky@1.8.2/node_modules/ky/distribution/utils/options.js
const findUnknownOptions = (request, options) => {
	const unknownOptions = {};
	for (const key in options) if (!(key in requestOptionsRegistry) && !(key in kyOptionKeys) && !(key in request)) unknownOptions[key] = options[key];
	return unknownOptions;
};

//#endregion
//#region node_modules/.pnpm/ky@1.8.2/node_modules/ky/distribution/core/Ky.js
var Ky = class Ky {
	static create(input, options) {
		const ky$1 = new Ky(input, options);
		const function_ = async () => {
			if (typeof ky$1._options.timeout === "number" && ky$1._options.timeout > maxSafeTimeout) throw new RangeError(`The \`timeout\` option cannot be greater than ${maxSafeTimeout}`);
			await Promise.resolve();
			let response = await ky$1._fetch();
			for (const hook of ky$1._options.hooks.afterResponse) {
				const modifiedResponse = await hook(ky$1.request, ky$1._options, ky$1._decorateResponse(response.clone()));
				if (modifiedResponse instanceof globalThis.Response) response = modifiedResponse;
			}
			ky$1._decorateResponse(response);
			if (!response.ok && ky$1._options.throwHttpErrors) {
				let error = new HTTPError(response, ky$1.request, ky$1._options);
				for (const hook of ky$1._options.hooks.beforeError) error = await hook(error);
				throw error;
			}
			if (ky$1._options.onDownloadProgress) {
				if (typeof ky$1._options.onDownloadProgress !== "function") throw new TypeError("The `onDownloadProgress` option must be a function");
				if (!supportsResponseStreams) throw new Error("Streams are not supported in your environment. `ReadableStream` is missing.");
				return streamResponse(response.clone(), ky$1._options.onDownloadProgress);
			}
			return response;
		};
		const isRetriableMethod = ky$1._options.retry.methods.includes(ky$1.request.method.toLowerCase());
		const result = (isRetriableMethod ? ky$1._retry(function_) : function_()).finally(async () => {
			if (!ky$1.request.bodyUsed) await ky$1.request.body?.cancel();
		});
		for (const [type, mimeType] of Object.entries(responseTypes)) result[type] = async () => {
			ky$1.request.headers.set("accept", ky$1.request.headers.get("accept") || mimeType);
			const response = await result;
			if (type === "json") {
				if (response.status === 204) return "";
				const arrayBuffer = await response.clone().arrayBuffer();
				const responseSize = arrayBuffer.byteLength;
				if (responseSize === 0) return "";
				if (options.parseJson) return options.parseJson(await response.text());
			}
			return response[type]();
		};
		return result;
	}
	request;
	abortController;
	_retryCount = 0;
	_input;
	_options;
	constructor(input, options = {}) {
		this._input = input;
		this._options = {
			...options,
			headers: mergeHeaders(this._input.headers, options.headers),
			hooks: mergeHooks({
				beforeRequest: [],
				beforeRetry: [],
				beforeError: [],
				afterResponse: []
			}, options.hooks),
			method: normalizeRequestMethod(options.method ?? this._input.method ?? "GET"),
			prefixUrl: String(options.prefixUrl || ""),
			retry: normalizeRetryOptions(options.retry),
			throwHttpErrors: options.throwHttpErrors !== false,
			timeout: options.timeout ?? 1e4,
			fetch: options.fetch ?? globalThis.fetch.bind(globalThis)
		};
		if (typeof this._input !== "string" && !(this._input instanceof URL || this._input instanceof globalThis.Request)) throw new TypeError("`input` must be a string, URL, or Request");
		if (this._options.prefixUrl && typeof this._input === "string") {
			if (this._input.startsWith("/")) throw new Error("`input` must not begin with a slash when using `prefixUrl`");
			if (!this._options.prefixUrl.endsWith("/")) this._options.prefixUrl += "/";
			this._input = this._options.prefixUrl + this._input;
		}
		if (supportsAbortController && supportsAbortSignal) {
			const originalSignal = this._options.signal ?? this._input.signal;
			this.abortController = new globalThis.AbortController();
			this._options.signal = originalSignal ? AbortSignal.any([originalSignal, this.abortController.signal]) : this.abortController.signal;
		}
		if (supportsRequestStreams) this._options.duplex = "half";
		if (this._options.json !== void 0) {
			this._options.body = this._options.stringifyJson?.(this._options.json) ?? JSON.stringify(this._options.json);
			this._options.headers.set("content-type", this._options.headers.get("content-type") ?? "application/json");
		}
		this.request = new globalThis.Request(this._input, this._options);
		if (this._options.searchParams) {
			const textSearchParams = typeof this._options.searchParams === "string" ? this._options.searchParams.replace(/^\?/, "") : new URLSearchParams(this._options.searchParams).toString();
			const searchParams = "?" + textSearchParams;
			const url = this.request.url.replace(/(?:\?.*?)?(?=#|$)/, searchParams);
			if ((supportsFormData && this._options.body instanceof globalThis.FormData || this._options.body instanceof URLSearchParams) && !(this._options.headers && this._options.headers["content-type"])) this.request.headers.delete("content-type");
			this.request = new globalThis.Request(new globalThis.Request(url, { ...this.request }), this._options);
		}
		if (this._options.onUploadProgress) {
			if (typeof this._options.onUploadProgress !== "function") throw new TypeError("The `onUploadProgress` option must be a function");
			if (!supportsRequestStreams) throw new Error("Request streams are not supported in your environment. The `duplex` option for `Request` is not available.");
			const originalBody = this.request.body;
			if (originalBody) this.request = streamRequest(this.request, this._options.onUploadProgress);
		}
	}
	_calculateRetryDelay(error) {
		this._retryCount++;
		if (this._retryCount > this._options.retry.limit || error instanceof TimeoutError) throw error;
		if (error instanceof HTTPError) {
			if (!this._options.retry.statusCodes.includes(error.response.status)) throw error;
			const retryAfter = error.response.headers.get("Retry-After") ?? error.response.headers.get("RateLimit-Reset") ?? error.response.headers.get("X-RateLimit-Reset") ?? error.response.headers.get("X-Rate-Limit-Reset");
			if (retryAfter && this._options.retry.afterStatusCodes.includes(error.response.status)) {
				let after = Number(retryAfter) * 1e3;
				if (Number.isNaN(after)) after = Date.parse(retryAfter) - Date.now();
				else if (after >= Date.parse("2024-01-01")) after -= Date.now();
				const max = this._options.retry.maxRetryAfter ?? after;
				return after < max ? after : max;
			}
			if (error.response.status === 413) throw error;
		}
		const retryDelay = this._options.retry.delay(this._retryCount);
		return Math.min(this._options.retry.backoffLimit, retryDelay);
	}
	_decorateResponse(response) {
		if (this._options.parseJson) response.json = async () => this._options.parseJson(await response.text());
		return response;
	}
	async _retry(function_) {
		try {
			return await function_();
		} catch (error) {
			const ms = Math.min(this._calculateRetryDelay(error), maxSafeTimeout);
			if (this._retryCount < 1) throw error;
			await delay(ms, { signal: this._options.signal });
			for (const hook of this._options.hooks.beforeRetry) {
				const hookResult = await hook({
					request: this.request,
					options: this._options,
					error,
					retryCount: this._retryCount
				});
				if (hookResult === stop) return;
			}
			return this._retry(function_);
		}
	}
	async _fetch() {
		for (const hook of this._options.hooks.beforeRequest) {
			const result = await hook(this.request, this._options);
			if (result instanceof Request) {
				this.request = result;
				break;
			}
			if (result instanceof Response) return result;
		}
		const nonRequestOptions = findUnknownOptions(this.request, this._options);
		const mainRequest = this.request;
		this.request = mainRequest.clone();
		if (this._options.timeout === false) return this._options.fetch(mainRequest, nonRequestOptions);
		return timeout(mainRequest, nonRequestOptions, this.abortController, this._options);
	}
};

//#endregion
//#region node_modules/.pnpm/ky@1.8.2/node_modules/ky/distribution/index.js
const createInstance = (defaults) => {
	const ky$1 = (input, options) => Ky.create(input, validateAndMerge(defaults, options));
	for (const method of requestMethods) ky$1[method] = (input, options) => Ky.create(input, validateAndMerge(defaults, options, { method }));
	ky$1.create = (newDefaults) => createInstance(validateAndMerge(newDefaults));
	ky$1.extend = (newDefaults) => {
		if (typeof newDefaults === "function") newDefaults = newDefaults(defaults ?? {});
		return createInstance(validateAndMerge(defaults, newDefaults));
	};
	ky$1.stop = stop;
	return ky$1;
};
const ky = createInstance();
var distribution_default = ky;

//#endregion
//#region src/errors/ValidationError.ts
/**
* 基础验证错误类
*/
var ValidationError = class ValidationError extends Error {
	constructor(message) {
		super(message);
		this.name = "ValidationError";
		Object.setPrototypeOf(this, ValidationError.prototype);
	}
};
/**
* 文件验证错误类
*/
var FileValidationError = class FileValidationError extends ValidationError {
	constructor(message) {
		super(message);
		this.name = "FileValidationError";
		Object.setPrototypeOf(this, FileValidationError.prototype);
	}
};
/**
* STS验证错误类
*/
var StsValidationError = class StsValidationError extends ValidationError {
	constructor(message) {
		super(message);
		this.name = "StsValidationError";
		Object.setPrototypeOf(this, StsValidationError.prototype);
	}
};

//#endregion
//#region src/utils/validators.ts
/**
* 验证文件参数
* @param file 要验证的文件对象
* @throws {FileValidationError} 当文件参数无效时抛出
*/
function validateFile(file) {
	if (file === null || file === void 0) throw new FileValidationError("文件参数不能为空");
	if (!(file instanceof File)) throw new FileValidationError("参数必须是File类型");
}
/**
* 验证STS响应对象
* @param stsResponse 要验证的STS响应对象
* @throws {StsValidationError} 当STS响应对象无效时抛出
*/
function validateStsResponse(stsResponse) {
	if (!stsResponse || typeof stsResponse !== "object") throw new StsValidationError("STS响应参数必须是一个对象");
	const requiredFields = [
		"ossEndpoint",
		"bucketName",
		"accessKeyId",
		"accessKeySecret",
		"securityToken",
		"expiration",
		"path"
	];
	for (const field of requiredFields) if (typeof stsResponse[field] !== "string" || !stsResponse[field]) throw new StsValidationError(`STS响应参数中的 ${field} 必须是非空字符串`);
}
/**
* 验证OSS前缀参数
* @param ossPrefix 要验证的OSS前缀
* @throws {ValidationError} 当OSS前缀参数无效时抛出
*/
function validateOssPrefix(ossPrefix) {
	if (ossPrefix !== void 0 && typeof ossPrefix !== "string") throw new ValidationError("OSS前缀参数必须是字符串类型");
}

//#endregion
//#region src/index.ts
const SUPPORTED_IMAGE_TYPES = [
	"image/jpeg",
	"image/jpg",
	"image/png",
	"image/webp"
];
const MAX_FILE_SIZE = 10 * 1024 * 1024;
/**
* 生成ISO8601格式的时间字符串
*/
function generateISO8601Time(seconds) {
	const now = /* @__PURE__ */ new Date();
	now.setTime(now.getTime() + seconds * 1e3);
	return now.toISOString();
}
/**
* 使用HMAC-SHA1算法生成签名
*/
async function generateHMACSignature(data, secret) {
	const sha1$1 = getSHA1Hasher();
	const hmac = await createHMAC(Promise.resolve(sha1$1), secret);
	hmac.init();
	hmac.update(data);
	const signatureArray = hmac.digest("binary");
	let binary = "";
	for (let i = 0; i < signatureArray.length; i++) binary += String.fromCharCode(signatureArray[i]);
	return btoa(binary);
}
/**
* 生成OSS PostObject Policy
*/
function generateOSSPolicy(expireTime = 3600) {
	const expiration = generateISO8601Time(expireTime);
	const policy = {
		expiration,
		conditions: [
			[
				"content-length-range",
				0,
				MAX_FILE_SIZE
			],
			[
				"starts-with",
				"$key",
				""
			],
			[
				"eq",
				"$success_action_status",
				"200"
			]
		]
	};
	return policy;
}
/**
* 生成OSS PostObject签名信息
*/
async function generateOSSSignature(stsResponse, fileName) {
	const policy = generateOSSPolicy();
	const policyBase64 = btoa(JSON.stringify(policy));
	const signature = await generateHMACSignature(policyBase64, stsResponse.accessKeySecret);
	const host = `https://${stsResponse.bucketName}.${stsResponse.ossEndpoint}`;
	const timestamp = Date.now();
	const fileExtension = fileName.split(".").pop() || "jpg";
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
function createOSSFormData(file, signatureResult) {
	const formData = new FormData();
	formData.append("key", signatureResult.key);
	formData.append("policy", signatureResult.policy);
	formData.append("OSSAccessKeyId", signatureResult.accessKeyId);
	formData.append("signature", signatureResult.signature);
	formData.append("success_action_status", "200");
	formData.append("x-oss-security-token", signatureResult.securityToken);
	formData.append("file", file);
	return formData;
}
/**
* 验证图片文件
*/
function validateImageFile(file) {
	if (!SUPPORTED_IMAGE_TYPES.includes(file.type)) return {
		valid: false,
		error: "不支持的文件格式，请选择 JPG, PNG 或 WebP 格式的图片"
	};
	if (file.size > MAX_FILE_SIZE) return {
		valid: false,
		error: "文件大小超过限制，请选择小于 10MB 的图片"
	};
	return { valid: true };
}
/**
* 上传图片到OSS (使用PostObject方式)
*/
async function uploadImageToOSS(file, stsResponse, ossPrefix = "") {
	try {
		validateFile(file);
		validateStsResponse(stsResponse);
		validateOssPrefix(ossPrefix);
		const validation = validateImageFile(file);
		if (!validation.valid) return {
			success: false,
			error: validation.error
		};
		const signatureResult = await generateOSSSignature(stsResponse, file.name);
		const formData = createOSSFormData(file, signatureResult);
		const response = await distribution_default.post(signatureResult.host, {
			body: formData,
			timeout: 3e4,
			throwHttpErrors: false
		});
		if (response.status === 200 || response.status === 204) return {
			success: true,
			url: `${ossPrefix}${signatureResult.key}`
		};
		else {
			let errorMessage = `OSS upload failed with status: ${response.status}`;
			try {
				const errorText = await response.text();
				if (errorText) {
					const codeMatch = errorText.match(/<Code>(.*?)<\/Code>/);
					const messageMatch = errorText.match(/<Message>(.*?)<\/Message>/);
					if (codeMatch && messageMatch) errorMessage = `${codeMatch[1]}: ${messageMatch[1]}`;
				}
			} catch (parseError) {
				console.warn("Failed to parse OSS error response:", parseError);
			}
			throw new Error(errorMessage);
		}
	} catch (error) {
		console.error("photo upload error:", error);
		let errorMessage = "upload failed, please try again";
		if (error instanceof ValidationError) return {
			success: false,
			error: error.message
		};
		else if (error instanceof Error) if (error.message.includes("timeout") || error.message.includes("network")) errorMessage = "network connection failed, please check your network and try again";
		else if (error.message.includes("FileAlreadyExists")) errorMessage = "file already exists, please rename the file and try again";
		else if (error.message.includes("EntityTooLarge")) errorMessage = "file size exceeds the maximum limit";
		else if (error.message.includes("InvalidArgument")) errorMessage = "invalid file format or parameters";
		else errorMessage = error.message;
		return {
			success: false,
			error: errorMessage
		};
	}
}
var src_default = uploadImageToOSS;

//#endregion
export { FileValidationError, StsValidationError, ValidationError, src_default as default, uploadImageToOSS };