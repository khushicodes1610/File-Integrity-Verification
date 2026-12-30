import crypto from "node:crypto";
import fs from "node:fs";

export function hashBuffer(buffer, algorithm = "sha256") {
  return crypto.createHash(algorithm).update(buffer).digest("hex");
}

export function hashFile(filePath, algorithm = "sha256") {
  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }
  const data = fs.readFileSync(filePath);
  return hashBuffer(data, algorithm);
}

export function compareHashes(expected, actual) {
  if (typeof expected !== "string" || typeof actual !== "string") {
    return false;
  }
  const a = Buffer.from(expected.trim().toLowerCase(), "utf8");
  const b = Buffer.from(actual.trim().toLowerCase(), "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
