import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { createManifest, verifyManifest } from "../src/manifest.js";

test("createManifest and verifyManifest detect intact, modified, and missing files", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "fiv-manifest-"));
  const fileA = path.join(dir, "a.txt");
  const fileB = path.join(dir, "b.txt");
  fs.writeFileSync(fileA, "original A", "utf8");
  fs.writeFileSync(fileB, "original B", "utf8");

  const prevCwd = process.cwd();
  process.chdir(dir);
  try {
    const manifest = createManifest(["a.txt", "b.txt"]);
    const intact = verifyManifest(manifest, dir);
    assert.equal(intact.passed, true);

    fs.writeFileSync(fileA, "tampered A", "utf8");
    fs.unlinkSync(fileB);

    const changed = verifyManifest(manifest, dir);
    assert.equal(changed.passed, false);
    assert.equal(changed.results.find((r) => r.file === "a.txt").status, "MODIFIED");
    assert.equal(changed.results.find((r) => r.file === "b.txt").status, "MISSING");
  } finally {
    process.chdir(prevCwd);
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
