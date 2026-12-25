// @ts-check

// Validates that packages' README.md files show the real output of their commands.
// Each single-line ```shell block directly followed by a ```plaintext block is run.
// Pass --update to rewrite the README.md files with the real output.

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const update = process.argv.includes("--update");

const commandWithOutput =
  /^(```shell\n(.+)\n```\n+```plaintext\n)([\s\S]*?)(\n```)$/gm;

/**
 * @param {string} command
 * @param {string} cwd
 */
function getOutput(command, cwd) {
  const { error, stderr, stdout } = spawnSync(command, {
    cwd,
    encoding: "utf8",
    // Don't let how this script was run (e.g. `npm run --silent`) change output.
    env: { ...process.env, FORCE_COLOR: "0", npm_config_loglevel: "notice" },
    shell: true,
  });

  if (error) {
    throw error;
  }

  // Lint reports make npm log its own errors, which the READMEs leave out.
  // Any other stderr is kept, so that crashes don't look like empty output.
  return (stdout + stderr.replace(/^npm .*\n?/gm, ""))
    .replaceAll(root, "~/typescript-eslint-examples")
    .replace(/[^\S\n]+$/gm, "")
    .trim();
}

for (const readme of fs.globSync("packages/*/README.md", { cwd: root }).sort()) {
  const readmePath = path.join(root, readme);
  const original = fs.readFileSync(readmePath, "utf8");

  const updated = original.replace(
    commandWithOutput,
    (_, before, command, expected, after) => {
      const actual = getOutput(command, path.dirname(readmePath));

      if (!update) {
        try {
          assert.equal(actual, expected);
          console.log(`✔ ${readme}: ${command}`);
        } catch (error) {
          console.error(`✖ ${readme}: ${command}`);
          console.error(/** @type {Error} */ (error).message);
          process.exitCode = 1;
        }
      }

      return before + actual + after;
    },
  );

  if (update && updated !== original) {
    fs.writeFileSync(readmePath, updated);
    console.log(`Updated ${readme}`);
  }
}

if (process.exitCode) {
  console.error("\nRun `npm run readmes:update` to update the README.md files.");
}
