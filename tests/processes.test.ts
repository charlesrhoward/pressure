import { describe, expect, test } from "bun:test";
import { parseProcessGroups } from "../src/collector/processes.ts";

describe("process grouping", () => {
  test("keeps terminal-launched processes separate from the hosting app", () => {
    const groups = parseProcessGroups(`
33969 1 1.8 160000 01:00:00 /Applications/Rex Server.app/Contents/MacOS/rex server run
28387 33969 0.0 7000 00:05:00 -zsh
28509 28387 0.0 700000 00:01:00 garu
33970 33969 0.5 50000 01:00:00 /Applications/Rex Server.app/Contents/MacOS/Rex Helper
`);

    const garu = groups.find((group) => group.displayName === "garu");
    const rex = groups.find((group) => group.displayName === "Rex Server");

    expect(garu?.pid).toBe(28509);
    expect(garu?.totalRssBytes).toBe(700000 * 1024);
    expect(rex?.children.map((child) => child.pid)).toEqual([33970]);
    expect(rex?.totalRssBytes).toBe(210000 * 1024);
  });
});
