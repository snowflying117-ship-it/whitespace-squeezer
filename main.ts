import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const input = readFileSync("/input/" + name);
const output = Buffer.allocUnsafe(input.length);
let written = 0;
// State 0: at the start of a line. State 1: inside the line's text.
// State 2: a blank run after text, with one tentative space already
// written; it is taken back if the line (or the file) ends there.
let state = 0;
let index = 0;

while (index < input.length) {
  const byte = input[index++];
  if (byte > 32) {
    output[written++] = byte;
    state = 1;
  } else if (byte === 32 || byte === 9) {
    if (state === 1) {
      output[written++] = 32;
      state = 2;
    }
  } else if (byte === 10) {
    if (state === 2) written--;
    output[written++] = 10;
    state = 0;
  } else {
    // Any other byte (a control character, or part of a multi-byte
    // character) is ordinary text and is copied as it is.
    output[written++] = byte;
    state = 1;
  }
}
if (state === 2) written--;

writeFileSync("/output/" + name.replace(/\.in$/, ".out"), output.subarray(0, written));
