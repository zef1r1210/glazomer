// Проверка переводов: каждая строка словаря и каждый вызов L(ru, ky, en) должны иметь три непустых варианта.
// Запуск: node tools/check-i18n.js
const fs = require("fs");
let problems = 0;
// 1) словарь STR
const src = fs.readFileSync(__dirname + "/../i18n.js", "utf8");
const STR = new Function(src.replace(/let LANG[\s\S]*?const L = [^\n]*\n/, "") + "; return STR;")();
for (const [k, v] of Object.entries(STR)) {
  if (k === "kyNote") continue;
  if (!Array.isArray(v) || v.length !== 3 || v.some(x => x === "" || x == null)) { console.log("STR." + k + ": нужно 3 перевода"); problems++; }
}
// 2) вызовы L(...) в коде: считаем аргументы верхнего уровня
for (const f of ["tasks.js", "app.js", "engine.js"]) {
  const s = fs.readFileSync(__dirname + "/../" + f, "utf8");
  let idx = 0;
  while ((idx = s.indexOf("L(", idx)) !== -1) {
    const prev = s[idx - 1];
    if (prev && /[\w$.]/.test(prev)) { idx += 2; continue; }
    let i = idx + 2, depth = 1, args = 1, q = null, line = s.slice(0, idx).split("\n").length;
    for (; i < s.length && depth; i++) {
      const c = s[i];
      if (q) { if (c === "\\") { i++; continue; } if (c === q) q = null; else if (q === "`" && c === "$" && s[i + 1] === "{") { let d = 1; i += 2; while (d && i < s.length) { if (s[i] === "{") d++; else if (s[i] === "}") d--; i++; } i--; } continue; }
      if (c === '"' || c === "'" || c === "`") q = c;
      else if ("([{".includes(c)) depth++;
      else if (")]}".includes(c)) depth--;
      else if (c === "," && depth === 1) args++;
    }
    if (args !== 3) { console.log(`${f}:${line}: L() с ${args} аргументами`); problems++; }
    idx = i;
  }
}
console.log(problems ? `Найдено проблем: ${problems}` : "Переводы в порядке ✓");
process.exit(problems ? 1 : 0);
