// npm test: rulează fiecare *.test.js într-un proces separat și spune care a picat
const { execFileSync } = require("child_process"), fs = require("fs"), path = require("path");
const only = process.argv[2], files = fs.readdirSync(__dirname).filter(f => f.endsWith(".test.js") && (!only || f.includes(only)));
let bad = 0;
for (const f of files) {
  let out = "", code = 0;
  try { out = execFileSync(process.execPath, ["-r", path.join(__dirname, "setup.js"), path.join(__dirname, f)], { encoding: "utf8", timeout: 120000, stdio: ["ignore", "pipe", "pipe"] }); }
  catch (e) { out = (e.stdout || "") + (e.stderr || ""); code = 1; }
  const last = out.trim().split("\n").pop() || "";
  const m = /(\d+)\/(\d+)\s*$/.exec(last), failed = code || /FAIL|✗|Error|[1-9]\d* failed/.test(out) || (m && m[1] !== m[2]);
  if (failed) bad++;
  console.log(`${failed ? "✗" : "✓"} ${f.padEnd(26)} ${last.slice(0, 100)}`);
  if (failed) console.log(out.split("\n").filter(l => /FAIL|✗|Error/.test(l)).slice(0, 8).map(l => "    " + l).join("\n"));
}
console.log(bad ? `${bad} din ${files.length} au picat` : `toate ${files.length} trec`);
process.exit(bad ? 1 : 0);
