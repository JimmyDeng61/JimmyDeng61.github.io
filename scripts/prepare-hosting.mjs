import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(projectRoot, ".openai", "hosting.json");
const destination = resolve(projectRoot, "dist", ".openai", "hosting.json");

mkdirSync(dirname(destination), { recursive: true });
copyFileSync(source, destination);

console.log("Prepared Sites hosting metadata in dist/.openai/hosting.json");
