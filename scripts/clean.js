#!/usr/bin/env node
// scripts/clean.js: empty dist/ before a full build (works on Windows too, unlike "rm -rf").
const fs = require("fs");
const path = require("path");
fs.rmSync(path.join(__dirname, "..", "dist"), { recursive: true, force: true });
