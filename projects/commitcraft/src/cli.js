#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { validateCommit, generateChangelog } from "./commitcraft.js";

function help() {
  console.log(`CommitCraft - Conventional Commit validator and changelog generator

Usage:
  commitcraft check "feat(ui): add settings screen"
  commitcraft check-file .git/COMMIT_EDITMSG
  commitcraft changelog [--from <ref>] [--to <ref>] [--version <label>]
`);
}

const [command, ...args] = process.argv.slice(2);
try {
  if (!command || command === "help" || command === "--help") help();
  else if (command === "check") {
    const result = validateCommit(args.join(" "));
    if (result.valid) console.log("✓ Valid Conventional Commit");
    else { console.error("✗ Invalid commit:", result.errors.join("; ")); process.exitCode = 1; }
  } else if (command === "check-file") {
    if (!args[0]) throw new Error("Provide a commit message file path");
    const result = validateCommit(readFileSync(args[0], "utf8"));
    if (result.valid) console.log("✓ Valid Conventional Commit");
    else { console.error("✗ Invalid commit:", result.errors.join("; ")); process.exitCode = 1; }
  } else if (command === "changelog") {
    const value = flag => { const i = args.indexOf(flag); return i < 0 ? null : args[i + 1]; };
    const from = value("--from") ?? "HEAD~20";
    const to = value("--to") ?? "HEAD";
    const version = value("--version") ?? "Unreleased";
    const raw = execFileSync("git", ["log", "--format=%B%x00", `${from}..${to}`], { encoding: "utf8" });
    const messages = raw.split("\0").map(x => x.trim()).filter(Boolean);
    process.stdout.write(generateChangelog(messages, version));
  } else { help(); process.exitCode = 2; }
} catch (error) {
  console.error(`CommitCraft: ${error.message}`);
  process.exitCode = 2;
}
