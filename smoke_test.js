const fs = require("fs");

const html = fs.readFileSync("index.html", "utf8");
const script = html.match(/<script>([\s\S]*)<\/script>/);

if (!script) {
  throw new Error("No inline script found.");
}

new Function(script[1]);

const requiredIds = [
  "country",
  "loadData",
  "sourceBox",
  "growthChart",
  "usersKpi",
  "arrKpi",
  "hoursKpi",
  "signalKpi",
  "weeklyUpdate",
  "decisionMemo",
  "initiatives"
];

const missing = requiredIds.filter((id) => !html.includes(`id="${id}"`));
if (missing.length) {
  throw new Error(`Missing DOM ids: ${missing.join(", ")}`);
}

console.log("syntax ok");
console.log("required ids ok");
console.log(`range controls ${(html.match(/type="range"/g) || []).length}`);
