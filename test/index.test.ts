import { test } from "node:test";
import assert from "node:assert";
import { forkCreate } from "../src/index.ts";

test("should create fork", () => {
  const result = forkCreate();
  assert(result >= 0, "fork result is pid of child process");
});
