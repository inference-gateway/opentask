import { expect, test } from "bun:test";

const guide = await Bun.file(
  new URL("../.agents/skills/opentask/references/github-workflow.md", import.meta.url)
).text();

test("the vendored workflow guide scopes permissions top-level-empty and job-write", () => {
  expect(guide).toContain("permissions: {}");
  expect(guide).toContain("`issues: write`,");
  expect(guide).toContain("`contents: write`,");
  expect(guide).toContain("`pull-requests: write`.");
});

test("the vendored workflow guide prescribes the bot-sender gate", () => {
  expect(guide).toContain("github.event_name == 'workflow_dispatch'");
  expect(guide).toContain("github.event.sender.type != 'Bot'");
  expect(guide).toContain("!endsWith(github.actor, '[bot]')");
});

test("the vendored workflow guide never instructs to enable debug logging or to persist checkout credentials", () => {
  expect(guide).not.toContain("debug: true");
  expect(guide).not.toContain("persist-credentials");
});
