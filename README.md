# File Integrity Verification

A lightweight **SHA-256 file integrity verification** utility with both a cross-platform **Node.js CLI** (zero external dependencies) and a **Windows PowerShell** helper script.

## Overview

This project calculates a file's SHA-256 cryptographic hash and compares it against a known digest or saved JSON manifest to detect tampering, accidental edits, or missing files.

## Features

- Compute SHA-256 checksums for single or multiple files
- Timing-safe hash comparison (`crypto.timingSafeEqual`)
- Generate and verify JSON hash manifests (`OK`, `MODIFIED`, `MISSING`)
- Windows PowerShell verification script (`scripts/verify-integrity.ps1`)
- Built-in unit tests (`node --test`) and GitHub Actions CI

## Usage

### Node.js CLI

```bash
# Compute hash
node src/cli.js hash sample.txt

# Verify against an expected SHA-256 digest
node src/cli.js check sample.txt <expected-sha256>

# Create a manifest for multiple files
node src/cli.js manifest checksums.json sample.txt README.md

# Verify files against a saved manifest
node src/cli.js verify-manifest checksums.json
```

### Windows PowerShell

```powershell
.\scripts\verify-integrity.ps1 -FilePath .\sample.txt
.\scripts\verify-integrity.ps1 -FilePath .\sample.txt -ExpectedHash "<sha256>"
```

## Running Tests

```bash
npm test
```

## Repository Contents

- `src/` — SHA-256 hashing, manifest management, and CLI entrypoint
- `scripts/verify-integrity.ps1` — PowerShell integrity verification script
- `tests/` — Automated unit tests
- `sample.txt` — Sample file used for practical verification
- `project 1_khushi.pdf` — Project report

## License

MIT License © 2026 Khushi Gill
