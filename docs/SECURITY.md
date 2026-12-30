# Security Notes

## Why SHA-256?

- **Collision resistance:** Computationally infeasible to find two distinct files producing the same 256-bit digest.
- **Avalanche effect:** Even a single-bit edit changes roughly half of the output hash bits.
- **Timing-safe comparison:** The Node.js verifier compares digests using `crypto.timingSafeEqual` to avoid leaking prefix match timing information.

## Limitations

SHA-256 detects accidental corruption and unauthorized modifications *only* when the expected hash or manifest itself is stored in a trusted location. For untrusted distribution channels, sign the manifest with a detached digital signature (e.g. GPG or Sigstore).
