import { cpSync, copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const output = join(root, "dist");
const publicFiles = ["index.html", "app.js", "styles.css", "seed-data.js"];

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || "";

if (Boolean(supabaseUrl) !== Boolean(supabaseAnonKey)) {
  throw new Error("Defina SUPABASE_URL e SUPABASE_ANON_KEY juntas.");
}

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });

publicFiles.forEach((file) => copyFileSync(join(root, file), join(output, file)));
cpSync(join(root, "assets"), join(output, "assets"), { recursive: true });

const browserConfig = `window.CHAVEIRO_CONFIG = ${JSON.stringify(
  {
    SUPABASE_URL: supabaseUrl,
    SUPABASE_ANON_KEY: supabaseAnonKey,
  },
  null,
  2
)};\n`;

writeFileSync(join(output, "config.js"), browserConfig, "utf8");

console.log(`Site gerado em ${output}`);
console.log(supabaseUrl ? "Supabase configurado." : "Supabase nao configurado: modo local ativo.");

