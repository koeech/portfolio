import fs from "node:fs";
import path from "node:path";

export function cvFileExists() {
  return fs.existsSync(path.join(process.cwd(), "public", "cv.pdf"));
}
