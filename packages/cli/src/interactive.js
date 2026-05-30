import readline from "node:readline";
import { clear, printMenu, renderSection } from "./render.js";

export function startInteractive() {
  printMenu();

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const prompt = () => {
    rl.question("  verse> ", (answer) => {
      const cmd = answer.trim().toLowerCase();
      if (cmd === "q" || cmd === "quit" || cmd === "exit") {
        console.log("\n  ◈ uplink closed. see you in the verse.\n");
        rl.close();
        return;
      }
      if (["1", "2", "3", "4", "5", "6"].includes(cmd)) {
        renderSection(cmd);
        printMenu();
      } else if (cmd === "") {
        renderSection("1");
        printMenu();
      } else {
        console.log("  Pick 1-6 or q.");
      }
      prompt();
    });
  };

  prompt();
}
