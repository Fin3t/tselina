/* tslint:disable */
/* eslint-disable */

export function start(): void;

/**
 * The worker's loader calls this with the page's first message: the packs' rows files as JSON.
 */
export function start_worker(config: string): void;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly start: () => void;
    readonly start_worker: (a: number, b: number) => [number, number];
    readonly wasm_bindgen_f66a8f1b101bf35c___convert__closures_____invoke___f64______true_: (a: number, b: number, c: number) => void;
    readonly wasm_bindgen_f66a8f1b101bf35c___convert__closures_____invoke___alloc_cb2b8d99256f33df___string__String__js_sys_b92342fb2abf81f1___Promise__true_: (a: number, b: number, c: number, d: number) => any;
    readonly wasm_bindgen_f66a8f1b101bf35c___convert__closures_____invoke___js_sys_b92342fb2abf81f1___Function_fn_wasm_bindgen_f66a8f1b101bf35c___JsValue_____wasm_bindgen_f66a8f1b101bf35c___sys__Undefined___js_sys_b92342fb2abf81f1___Function_fn_wasm_bindgen_f66a8f1b101bf35c___JsValue_____wasm_bindgen_f66a8f1b101bf35c___sys__Undefined_______true_: (a: number, b: number, c: any, d: any) => void;
    readonly wasm_bindgen_f66a8f1b101bf35c___convert__closures_____invoke___wasm_bindgen_f66a8f1b101bf35c___JsValue__core_608f92abc48d28da___result__Result_____wasm_bindgen_f66a8f1b101bf35c___JsError___true_: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_f66a8f1b101bf35c___convert__closures_____invoke___web_sys_afbdd509859dbf71___features__gen_MouseEvent__MouseEvent______true_: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_f66a8f1b101bf35c___convert__closures_____invoke___web_sys_afbdd509859dbf71___features__gen_MouseEvent__MouseEvent______true__1_: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_f66a8f1b101bf35c___convert__closures_____invoke___web_sys_afbdd509859dbf71___features__gen_MouseEvent__MouseEvent______true__1__10: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_f66a8f1b101bf35c___convert__closures_____invoke___web_sys_afbdd509859dbf71___features__gen_MouseEvent__MouseEvent______true__1__11: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_f66a8f1b101bf35c___convert__closures_____invoke___web_sys_afbdd509859dbf71___features__gen_MouseEvent__MouseEvent______true__1__6: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_f66a8f1b101bf35c___convert__closures_____invoke___web_sys_afbdd509859dbf71___features__gen_MouseEvent__MouseEvent______true__1__7: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_f66a8f1b101bf35c___convert__closures_____invoke___web_sys_afbdd509859dbf71___features__gen_MouseEvent__MouseEvent______true__1__8: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_f66a8f1b101bf35c___convert__closures_____invoke_______true_: (a: number, b: number) => void;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __externref_table_alloc: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __wbindgen_destroy_closure: (a: number, b: number) => void;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
