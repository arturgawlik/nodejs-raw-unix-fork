import { forkCreate, simpleLog } from "../../src/index.ts";

simpleLog("before fork from pid: " + process.pid);
const fork = forkCreate();
simpleLog("after fork from pid " + process.pid);
// await new Promise((res) => setTimeout(res, 100_000));
