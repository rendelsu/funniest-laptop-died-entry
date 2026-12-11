import fs from "node:fs";
import path from "node:path";

process.umask(0o022);

const outputDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true, mode: 0o755 });

const line = "You had ONE job: plug me in. Now watch me die in 4K. Goodb—";

fs.writeFileSync(path.join(outputDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
