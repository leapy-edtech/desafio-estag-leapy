// tests/harness.js
// Simples harness que lê tests/cases.json, executa index.js para cada input e compara a saída.

const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

const cases = JSON.parse(fs.readFileSync(path.join(__dirname, "cases.json"), "utf8"));

function runCase(testCase) {
  return new Promise((resolve) => {
    const child = spawn("node", [path.join(__dirname, "..", "index.js")], { stdio: ["pipe", "pipe", "inherit"] });
    let output = "";
    child.stdout.on("data", (d) => output += d.toString());
    child.on("close", (code) => {
      try {
        const parsed = JSON.parse(output.trim());
        const ok = JSON.stringify(parsed) === JSON.stringify(testCase.out);
        resolve({ ok, expected: testCase.out, got: parsed });
      } catch (e) {
        resolve({ ok: false, error: "invalid-json", raw: output });
      }
    });
    child.stdin.write(JSON.stringify(testCase.in));
    child.stdin.end();
  });
}

(async () => {
  let passed = 0;
  for (let i = 0; i < cases.length; i++) {
    const res = await runCase(cases[i]);
    if (res.ok) {
      console.log(`case ${i+1}: OK`);
      passed++;
    } else {
      console.log(`case ${i+1}: FAIL`);
      console.log(" expected:", JSON.stringify(res.expected));
      console.log("   got  :", res.raw ? res.raw.trim() : JSON.stringify(res.got || res.error));
    }
  }
  console.log(`\n${passed} / ${cases.length} passed.`);
  process.exit(passed === cases.length ? 0 : 1);
})();
