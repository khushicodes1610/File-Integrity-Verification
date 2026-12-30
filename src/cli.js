import { compareHashes, hashFile } from "./hash.js";
import { createManifest, loadManifest, saveManifest, verifyManifest } from "./manifest.js";

function usage() {
  console.log(`File Integrity Verification (SHA-256)

Usage:
  node src/cli.js hash <file>
  node src/cli.js check <file> <expected-sha256>
  node src/cli.js manifest <manifest.json> <file1> [file2 ...]
  node src/cli.js verify-manifest <manifest.json>
`);
}

function main(argv) {
  const [command, ...args] = argv;
  if (!command || command === "--help" || command === "-h") {
    usage();
    return 0;
  }

  switch (command) {
    case "hash": {
      const [file] = args;
      if (!file) throw new Error("Provide a file path to hash.");
      console.log(`${hashFile(file)}  ${file}`);
      return 0;
    }
    case "check": {
      const [file, expected] = args;
      if (!file || !expected) throw new Error("Usage: check <file> <expected-sha256>");
      const actual = hashFile(file);
      const ok = compareHashes(expected, actual);
      console.log(ok ? `OK: ${file} matches expected hash.` : `MISMATCH: ${file}\n  expected: ${expected}\n  actual:   ${actual}`);
      return ok ? 0 : 1;
    }
    case "manifest": {
      const [manifestPath, ...files] = args;
      if (!manifestPath || files.length === 0) {
        throw new Error("Usage: manifest <manifest.json> <file1> [file2 ...]");
      }
      const manifest = createManifest(files);
      saveManifest(manifestPath, manifest);
      console.log(`Saved manifest with ${files.length} file(s) to ${manifestPath}`);
      return 0;
    }
    case "verify-manifest": {
      const [manifestPath] = args;
      if (!manifestPath) throw new Error("Usage: verify-manifest <manifest.json>");
      const report = verifyManifest(loadManifest(manifestPath));
      for (const r of report.results) {
        console.log(`[${r.status}] ${r.file}`);
      }
      return report.passed ? 0 : 1;
    }
    default:
      usage();
      return 1;
  }
}

try {
  process.exitCode = main(process.argv.slice(2));
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
