// The Painfully Honest Out-of-Office — entry for make.fun
import { mkdirSync, writeFileSync } from "node:fs";

function buildLine(): string {
  return "Out of office until Monday. I am not 'recharging' — I am hiding from this inbox, and if your email is urgent, it is still not more urgent than my nap.";
}

const line = buildLine();
if (line.length > 200 || line.trim() === "") {
  throw new Error(`line invalid: ${line.length} chars`);
}
if (!line.includes("Monday")) {
  throw new Error("out-of-office line must name the return day");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
