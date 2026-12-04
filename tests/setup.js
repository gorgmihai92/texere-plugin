// Pentru teste: „obsidian” e un stub (clase goale), iar .md/.css se citesc ca text, ca în esbuild
const Module = require("module"), path = require("path"), fs = require("fs");
const orig = Module._resolveFilename;
Module._resolveFilename = function (req, ...rest) { return req === "obsidian" ? path.join(__dirname, "obsidian-stub.js") : orig.call(this, req, ...rest); };
for (const ext of [".md", ".css"]) require.extensions[ext] = (m, f) => { m.exports = fs.readFileSync(f, "utf8"); };
