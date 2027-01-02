// Copies climb-lock.js into middleware.js between its markers.
import { readFileSync, writeFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const at = (f) => new URL('../' + f, import.meta.url);
export const want = () => '/*climb-lock:start*/\nconst climbLock = (() => {\n' + readFileSync(at('climb-lock.js'), 'utf8').replace('export async function climbLock', 'async function climbLock').trimEnd() + '\nreturn climbLock;\n})();\n/*climb-lock:end*/';
export const block = /\/\*climb-lock:start\*\/[\s\S]*\/\*climb-lock:end\*\//;
if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(at('middleware.js'), readFileSync(at('middleware.js'), 'utf8').replace(block, () => want()));
