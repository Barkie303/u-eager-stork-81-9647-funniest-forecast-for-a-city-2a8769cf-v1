// SPDX-License-Identifier: MIT
// Funniest Forecast for a City That Isn't — make.fun entry v1, one bulletin-style line for an invented town.
// Writes one line, at most 120 characters, to entry.txt.

const forecast =
  "Blorptown: heavy rain of lost socks expected all afternoon, with a 90% chance your left shoe floods first.";

const outDir = Deno.env.get("MAKEFUN_OUTPUT_DIR") ?? "/output";
await Deno.mkdir(outDir, { recursive: true });
await Deno.writeTextFile(`${outDir}/entry.txt`, forecast);
console.log(`Wrote ${forecast.length} characters to ${outDir}/entry.txt`);
