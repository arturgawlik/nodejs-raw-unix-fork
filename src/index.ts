import { createRequire } from "node:module";
import { join } from "node:path";

const { fork_create, simple_log } = createRequire(import.meta.url)(
  join(import.meta.dirname, "../build/Release/nodejs-raw-unix-fork.node")
);

export type ForkCreateResult = number;

/**
 * Calls `fork` syscall and returns:
 * `-1` in case of the error.
 * PID in context of parent process.
 * `0` in context of child process.
 */
export const forkCreate = (): ForkCreateResult => {
  return fork_create();
};

export const simpleLog = (msg: string): void => {
  simple_log(msg);
};
