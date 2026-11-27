import { cp, access } from "node:fs/promises";
import { spawn } from "node:child_process";

await access(".next/standalone/server.js");
await cp("public", ".next/standalone/public", { recursive: true, force: true });
await cp(".next/static", ".next/standalone/.next/static", { recursive: true, force: true });
const child = spawn(process.execPath, [".next/standalone/server.js"], {
  env: { ...process.env, HOSTNAME: process.env.HOSTNAME ?? "127.0.0.1" },
  stdio: "inherit",
});
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill(signal));
child.on("exit", (code) => { process.exitCode = code ?? 1; });
