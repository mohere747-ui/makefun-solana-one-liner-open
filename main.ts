#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

// The judged line — copy exactly, byte for byte, into the entry file.
// Must not be changed: no token, price, or promise ("moon", "APR", "100x").
// Selected because it states one specific, verifiable fact about the network itself.
const ENTRY = "Solana: the open network where the world's payment volume moves in under a second, for free, with no gatekeepers.";

// main.ts sits at the repo root, so __dirname resolves there (not to out/).
// The judge mounts the entry at /output; override with OUTPUT_DIR for local builds.
const outDir = process.env.OUTPUT_DIR || (fs.existsSync('/output') ? '/output' : path.resolve(__dirname, 'out'));

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), ENTRY, 'utf8');

console.log('entry written to ' + path.join(outDir, 'entry.txt'));
