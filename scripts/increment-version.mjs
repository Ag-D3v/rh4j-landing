import fs from "node:fs";
import path from "node:path";

const versionPath = path.resolve("src/data/version.json");

const data = JSON.parse(
  fs.readFileSync(versionPath, "utf8")
);

const [major, minor] = data.version.split(".").map(Number);

let nextMajor = major;
let nextMinor = minor + 1;

if (nextMinor > 99) {
  nextMajor++;
  nextMinor = 0;
}

data.version = `${nextMajor}.${String(nextMinor).padStart(2, "0")}`;

fs.writeFileSync(
  versionPath,
  JSON.stringify(data, null, 2) + "\n"
);

console.log(`RH4J version: ${data.version}`);