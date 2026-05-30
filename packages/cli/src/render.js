import boxen from "boxen";
import chalk from "chalk";
import gradient from "gradient-string";
import { BOOT_LINES, MARQUEE, PROFILE } from "./data.js";
import { LOGO, SIGIL } from "./art.js";

const g = gradient(["#ff6b35", "#f7931e", "#ffcd3c", "#c850c0", "#4158d0"]);
const accent = chalk.hex("#ff6b35");
const dim = chalk.hex("#6b7280");
const hi = chalk.hex("#22d3ee");
const ember = chalk.hex("#fb923c");

export function clear() {
  console.clear();
}

export function printLogo() {
  console.log(g.multiline(LOGO));
  console.log(dim(SIGIL));
  console.log();
}

export function printHeader() {
  const title = g.multiline(`  ${PROFILE.alias}  ·  ${PROFILE.name}`);
  console.log(title);
  console.log(ember(`  ${PROFILE.tagline}`));
  console.log(dim(`  ${PROFILE.location}`));
  console.log();
}

export function printMarquee() {
  const line = MARQUEE.repeat(2);
  console.log(dim(line.slice(0, process.stdout.columns || 80)));
  console.log();
}

export function printBio() {
  console.log(hi("  $ whoami"));
  console.log(`  > ${PROFILE.bio}`);
  console.log();
}

export function printNow() {
  console.log(hi("  $ cat ./now.txt"));
  for (const line of PROFILE.now) {
    console.log(`  > ${line}`);
  }
  console.log();
}

export function printStats() {
  const s = PROFILE.stats;
  const box = boxen(
    [
      `${accent("followers")}  ${s.followers}`,
      `${accent("following")}  ${s.following}`,
      `${accent("repos")}     ${s.repos}`,
      `${accent("blogs")}     ${s.blogs}`,
      `${accent("mentored")}  ${s.mentored}`,
    ].join("\n"),
    {
      title: "live stats",
      titleAlignment: "center",
      padding: 1,
      borderStyle: "round",
      borderColor: "magenta",
    }
  );
  console.log(box);
}

export function printFlagship() {
  console.log(hi("  $ ls ./flagship/"));
  for (const p of PROFILE.flagship) {
    console.log(`  ${accent("▸")} ${chalk.bold(p.name)} ${dim("—")} ${p.desc}`);
    console.log(`    ${dim(p.url)}`);
  }
  console.log();
}

export function printStack() {
  console.log(hi("  $ echo $STACK"));
  const cols = 5;
  const items = PROFILE.stack;
  for (let i = 0; i < items.length; i += cols) {
    const row = items.slice(i, i + cols).map((t) => ember(`[${t}]`)).join(" ");
    console.log(`  ${row}`);
  }
  console.log();
}

export function printBadges() {
  console.log(hi("  $ badges --list"));
  console.log(`  ${PROFILE.badges.map((b) => chalk.hex("#a78bfa")(`◆ ${b}`)).join("\n  ")}`);
  console.log();
}

export function printExperience() {
  console.log(hi("  $ timeline --recent"));
  for (const e of PROFILE.experience) {
    console.log(`  ${chalk.bold(e.role)} ${dim("@")} ${e.org}`);
    console.log(`    ${dim(e.period)}`);
  }
  console.log();
}

export function printLinks() {
  console.log(hi("  $ open --channels"));
  PROFILE.links.forEach((l, i) => {
    console.log(`  ${chalk.bold(String(i + 1).padStart(2, "0"))}. ${accent(l.label)} ${dim(l.hint || "")}`);
    console.log(`      ${l.value}`);
  });
  console.log();
}

export function printFooter() {
  const box = boxen(
    [
      g("  if you vibe with the verse, fuel the transmission"),
      "",
      `  ⭐ Star the repo: ${chalk.underline("github.com/Ayush7614/ayush-verse-card")}`,
      `  📡 npm: ${chalk.cyan("npx ayush-verse")}  ·  pip: ${chalk.cyan("pipx run ayush-verse")}`,
      "",
      dim("  © 2026 Ayush Kumar · built with curiosity · shipped in the open"),
    ].join("\n"),
    { padding: 1, borderColor: "yellow", borderStyle: "classic" }
  );
  console.log(box);
}

export function printPlain() {
  console.log(JSON.stringify(PROFILE, null, 2));
}

export function printMenu() {
  console.log();
  console.log(hi("  INTERACTIVE MODE — pick a channel (number), or q to quit"));
  console.log(dim("  ─────────────────────────────────────────────────"));
  const menu = [
    ["1", "Full transmission (default view)"],
    ["2", "whoami + now.txt"],
    ["3", "Flagship projects"],
    ["4", "Experience timeline"],
    ["5", "Connect — all links"],
    ["6", "Export JSON (--json also works)"],
    ["q", "Exit uplink"],
  ];
  for (const [key, label] of menu) {
    console.log(`  ${accent(key)}  ${label}`);
  }
  console.log();
}

export async function runBootSequence(oraFactory) {
  const spinner = oraFactory({ color: "magenta" }).start(BOOT_LINES[0]);
  for (let i = 1; i < BOOT_LINES.length; i++) {
    await delay(280);
    spinner.text = BOOT_LINES[i];
  }
  await delay(400);
  spinner.succeed(chalk.hex("#34d399")("UPLINK ESTABLISHED"));
  console.log();
}

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export function renderFull() {
  printLogo();
  printHeader();
  printMarquee();
  printBio();
  printNow();
  printStats();
  printFlagship();
  printStack();
  printBadges();
  printExperience();
  printLinks();
  printFooter();
}

export function renderSection(id) {
  clear();
  printLogo();
  switch (id) {
    case "1":
      printHeader();
      printMarquee();
      printBio();
      printNow();
      printStats();
      printFlagship();
      printStack();
      printExperience();
      printLinks();
      printFooter();
      break;
    case "2":
      printBio();
      printNow();
      break;
    case "3":
      printFlagship();
      printStack();
      break;
    case "4":
      printExperience();
      printBadges();
      break;
    case "5":
      printLinks();
      break;
    case "6":
      printPlain();
      break;
    default:
      console.log(dim("  Unknown channel."));
  }
}
