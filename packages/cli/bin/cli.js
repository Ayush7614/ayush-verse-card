#!/usr/bin/env node

import ora from "ora";
import {
  clear,
  renderFull,
  renderSection,
  runBootSequence,
  printPlain,
  printMenu,
} from "../src/render.js";
import { startInteractive } from "../src/interactive.js";

const args = process.argv.slice(2);

function hasFlag(flag) {
  return args.includes(flag);
}

async function main() {
  const plain = hasFlag("--json") || hasFlag("-j");
  const noBoot = hasFlag("--no-boot");
  const interactive =
    hasFlag("-i") || hasFlag("--interactive") || process.stdin.isTTY === false ? false : !hasFlag("--no-menu");

  if (plain) {
    printPlain();
    return;
  }

  if (!noBoot) {
    clear();
    await runBootSequence(ora);
  }

  if (hasFlag("--section") || hasFlag("-s")) {
    const idx = args.findIndex((a) => a === "--section" || a === "-s");
    const id = args[idx + 1] || "1";
    clear();
    renderSection(id);
    return;
  }

  renderFull();

  if (interactive && process.stdin.isTTY) {
    startInteractive();
  }
}

main().catch((err) => {
  console.error("Transmission error:", err.message);
  process.exit(1);
});
