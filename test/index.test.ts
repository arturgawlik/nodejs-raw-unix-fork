import { after, test } from "node:test";
import assert from "node:assert";
import { spawn } from "node:child_process";
import { join } from "node:path";
import { pipeline } from "node:stream/promises";
import { closeSync } from "node:fs";
import { forkCreate } from "../src/index.ts";

test("should create fork", () => {
  const result = forkCreate();
  assert(result >= 0, "fork result is pid of child process");
});
