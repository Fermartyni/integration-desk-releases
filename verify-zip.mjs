// Use a trusted copy of this tool and update-public.pem, outside the ZIP.
import { readFile, stat } from "node:fs/promises";
import { createHash, verify } from "node:crypto";
import { basename, dirname, join } from "node:path";
import { createReadStream } from "node:fs";
import assert from "node:assert/strict";

const zip = process.argv[2];
assert(zip && process.argv.length === 3, "Uso: node verify-zip.mjs archivo.zip");
const name = basename(zip);
const match = /^Integration-Desk-(\d+\.\d+\.\d+)-(?:windows|macos|linux)-(?:arm64|x64)\.zip$/.exec(name);
assert(match, "Se necesita el nombre original del instalador.");
const index = join(dirname(zip), "integration-desk-installers.json");
const key = await readFile(new URL("update-public.pem", import.meta.url));
assert((await stat(index)).size <= 8192 && (await stat(index + ".sig")).size <= 128);
const data = await readFile(index);
const sig = Buffer.from(await readFile(index + ".sig", "utf8"), "base64");
assert(sig.length === 64 && verify(null, data, key, sig), "Firma del índice incorrecta.");
const { schema, version, files } = JSON.parse(data);
assert(schema === 1 && version === match[1] && Array.isArray(files) && files.length === 6);
const expected = files.filter(f => f.name === name);
assert(expected.length === 1 && expected[0].size === (await stat(zip)).size, "Instalador ausente o tamaño incorrecto.");
const hash = createHash("sha256");
for await (const chunk of createReadStream(zip)) hash.update(chunk);
assert.equal(hash.digest("hex"), expected[0].sha256, "Huella del instalador incorrecta.");
console.log("Firma y SHA-256 verificados", name);
