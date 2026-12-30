import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { compareHashes, hashBuffer, hashFile } from "../src/hash.js";

test("hashBuffer computes standard SHA-256 digest", () => {
  assert.equal(
    hashBuffer(Buffer.from("hello", "utf8")),
    "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824"
  );
});

test("compareHashes is case-insensitive and timing-safe", () => {
  const digest = hashBuffer(Buffer.from("abc", "utf8"));
  assert.equal(compareHashes(digest, digest.toUpperCase()), true);
  assert.equal(compareHashes(digest, "0".repeat(digest.length)), false);
  assert.equal(compareHashes(digest, "short"), false);
});

test("hashFile reads and hashes a file on disk", () => {
  const tmpFile = path.join(os.tmpdir(), `fiv-test-${Date.now()}.txt`);
  fs.writeFileSync(tmpFile, "hello", "utf8");
  try {
    assert.equal(
      hashFile(tmpFile),
      "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824"
    );
  } finally {
    fs.unlinkSync(tmpFile);
  }
});
