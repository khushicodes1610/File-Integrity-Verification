import fs from "node:fs";
import path from "node:path";
import { compareHashes, hashFile } from "./hash.js";

export function createManifest(files, algorithm = "sha256") {
  const entries = {};
  for (const file of files) {
    const resolved = path.resolve(file);
    entries[file] = {
      algorithm,
      hash: hashFile(resolved, algorithm),
      sizeBytes: fs.statSync(resolved).size,
    };
  }
  return {
    version: 1,
    algorithm,
    generatedAt: new Date().toISOString(),
    files: entries,
  };
}

export function saveManifest(manifestPath, manifest) {
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");
}

export function loadManifest(manifestPath) {
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Manifest not found: ${manifestPath}`);
  }
  return JSON.parse(fs.readFileSync(manifestPath, "utf8"));
}

export function verifyManifest(manifest, baseDir = process.cwd()) {
  const results = [];
  for (const [file, info] of Object.entries(manifest.files || {})) {
    const fullPath = path.resolve(baseDir, file);
    if (!fs.existsSync(fullPath)) {
      results.push({ file, status: "MISSING", expected: info.hash, actual: null });
      continue;
    }
    const actual = hashFile(fullPath, info.algorithm || manifest.algorithm || "sha256");
    const ok = compareHashes(info.hash, actual);
    results.push({
      file,
      status: ok ? "OK" : "MODIFIED",
      expected: info.hash,
      actual,
    });
  }
  return {
    passed: results.every((r) => r.status === "OK"),
    results,
  };
}
